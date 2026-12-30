<?php namespace Neonbug\Common\Helpers;

use App;
use DateTimeImmutable;
use DateTimeInterface;
use Route;
use Neonbug\Common\Models\Language;
use Neonbug\Common\Traits\PasswordTraitInterface;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use PhpOffice\PhpSpreadsheet\Cell\DataType;
use PhpOffice\PhpSpreadsheet\Shared\Date;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

/**
 * Exports all items of an admin list to an Excel file, with a column for each language of language dependent fields.
 *
 * PhpSpreadsheet is optional, so check isAvailable() first.
 */
class AdminListExport {

	const MAX_LENGTH    = 32767; // of text in a cell
	const MAX_LINKS     = 65530; // Excel doesn't support more of them on a sheet
	const COLUMN_WIDTHS = [ 'date' => 14, 'boolean' => 12, 'rich_text' => 60 ];

	protected $params;
	protected $options;
	protected $fields;
	protected $links_count = 0;

	/**
	 * @param array $params  the same parameters as passed to the list view
	 * @param array $options list config; export (false, or an array with fields) and default_sort are used here, as well as
	 *                       language_dependent_fields, which contains names of fields that are always exported in all languages
	 */
	public function __construct(array $params, array $options = [])
	{
		$this->params  = $params;
		$this->options = $options;
		$this->fields  = $options['export']['fields'] ?? $params['fields'];
	}

	public static function isAvailable(array $options = [])
	{
		return (($options['export'] ?? true) !== false && class_exists(Spreadsheet::class));
	}

	public function download($repo_class)
	{
		$list_table = new AdminListTable($this->params, $this->options);
		$has_views  = (sizeof(array_filter($this->fields, function($field) { return $this->isCustomType($field['type']); })) > 0);

		$items = App::make('\Neonbug\Common\Helpers\AdminHelper')
			->getListItems($repo_class, $has_views ? null : $list_table->getColumnNames()); // we don't know what custom views use
		$items = $list_table->sortItemsAsShown($items);

		$path = tempnam(sys_get_temp_dir(), 'export');
		try
		{
			$spreadsheet = $this->createSpreadsheet($items);
			(new Xlsx($spreadsheet))->setPreCalculateFormulas(false)->save($path);
			$spreadsheet->disconnectWorksheets(); // memory isn't freed otherwise
		}
		catch (\Throwable $e)
		{
			unlink($path);
			throw $e;
		}

		return response()->download($path, $this->params['package_name'] . '-' . date('Y-m-d') . '.xlsx', [
			'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
		])->setPrivate()->deleteFileAfterSend();
	}

	protected function createSpreadsheet($items)
	{
		$columns = $this->getColumns($items);
		$values  = $this->getLanguageValues($items, $columns);

		$spreadsheet = new Spreadsheet();
		$sheet = $spreadsheet->getActiveSheet();
		$sheet->setTitle(mb_substr(preg_replace('/[^\w\- ]/u', '', $this->params['package_name']), 0, 31));

		foreach ($columns as $i=>$column)
		{
			$this->setText($sheet->getCell([ $i + 1, 1 ]), $column['title']);
			$sheet->getColumnDimensionByColumn($i + 1)->setWidth($column['is_id'] ? 10 : (static::COLUMN_WIDTHS[$column['type']] ?? 30));
		}

		$row = 1;
		foreach ($items as $item)
		{
			$row++;
			$item_values = $values[$item->{$item->getKeyName()}] ?? [];
			foreach ($columns as $i=>$column)
			{
				$name  = ($column['type'] == 'content-link' ? 'slug' : $column['name']);
				$value = ($column['language'] === null ? $item->$name : ($item_values[$column['language']->id_language][$name] ?? null));

				$this->setValue($sheet, [ $i + 1, $row ], $column, $value, $item);
			}
		}

		if (sizeof($columns) > 0)
		{
			$last_column = Coordinate::stringFromColumnIndex(sizeof($columns));
			$sheet->getStyle('A1:' . $last_column . '1')->getFont()->setBold(true);
			$sheet->setAutoFilter('A1:' . $last_column . $row);
			$sheet->freezePane('A2');
		}
		foreach ($columns as $i=>$column)
		{
			if ($column['type'] != 'date' || $row == 1) continue;
			$letter = Coordinate::stringFromColumnIndex($i + 1);
			$sheet->getStyle($letter . '2:' . $letter . $row)->getNumberFormat()->setFormatCode($this->getDateFormat());
		}
		$sheet->setSelectedCells('A1');

		return $spreadsheet;
	}

	protected function getColumns($items)
	{
		$key_name  = ($items->isEmpty() ? null : $items->first()->getKeyName());
		$languages = $this->getLanguages();
		$language_dependent_fields = $this->getLanguageDependentFields($items);
		$secret_fields = $this->getSecretFields($items);

		$columns = [];
		foreach ($this->fields as $field_name=>$field)
		{
			if (in_array($field_name, $secret_fields)) continue;

			$is_custom = $this->isCustomType($field['type']);
			$is_language_dependent = !$is_custom && // custom views are only rendered in list's language
				in_array($field['type'] == 'content-link' ? 'slug' : $field_name, $language_dependent_fields);

			foreach (($is_language_dependent ? $languages : [ null ]) as $language)
			{
				$columns[] = [
					'name'     => $field_name,
					'field'    => $field,
					'type'     => ($is_custom ? 'custom' : $field['type']),
					'title'    => $this->getTitle($field_name) .
						($language === null || sizeof($languages) == 1 ? '' : ' (' . $language->locale . ')'),
					'is_id'    => $field_name === $key_name,
					'language' => $language
				];
			}
		}
		return $columns;
	}

	// default language is first
	protected function getLanguages()
	{
		$default_locale = config('app.default_locale');
		return Language::orderBy('id_language')->get()
			->sortBy(function($language) use ($default_locale) { return ($language->locale == $default_locale ? 0 : 1); })
			->values()->all();
	}

	// controllers that don't use list from the base controller might not pass them, so also check which ones have been saved
	protected function getLanguageDependentFields($items)
	{
		$saved_fields = ($items->isEmpty() ? [] :
			App::make('ResourceRepository')->getColumnNames($items->first()->getTableName()));
		return array_merge($this->options['language_dependent_fields'] ?? [], $saved_fields);
	}

	protected function getSecretFields($items)
	{
		$fields = [ 'password', 'remember_token' ];
		if ($items->isEmpty()) return $fields;

		$item = $items->first();
		return array_merge($fields, $item->getHidden(), ($item instanceof PasswordTraitInterface ? $item::getPasswordFields() : []));
	}

	// returns values in this format: [ id_row => [ id_language => [ 'column_name' => 'field value' ] ] ]
	protected function getLanguageValues($items, array $columns)
	{
		$names = [];
		foreach ($columns as $column)
		{
			if ($column['language'] !== null) $names[] = ($column['type'] == 'content-link' ? 'slug' : $column['name']);
		}
		if ($items->isEmpty() || sizeof($names) == 0) return [];

		return App::make('ResourceRepository')->getTableValues($items->first()->getTableName(), array_values(array_unique($names)));
	}

	// fields that aren't on the list only have a title on the add form
	protected function getTitle($field_name)
	{
		foreach ([ 'list', 'add' ] as $page)
		{
			$key   = $this->params['package_name'] . '::admin.' . $page . '.field-title.' . $field_name;
			$title = trans($key);
			if ($title != $key) return $title;
		}
		return $field_name;
	}

	protected function isCustomType($type)
	{
		if ($type == 'rich_text' || in_array($type, AdminListTable::BUILT_IN_TYPES)) return false;
		return view()->exists($this->getViewName($type)); // other types, e.g. single_line_text, are exported as text
	}

	protected function getViewName($type)
	{
		return (stripos($type, '::') !== false ? $type : 'common_admin::list_fields.' . $type);
	}

	protected function setValue($sheet, array $position, array $column, $value, $item)
	{
		$type = $column['type'];

		if ($type == 'boolean')
		{
			$is_true = ($value === true || $value === 1 || $value === '1');
			$this->setText($sheet->getCell($position), trans('common::admin.list.table.' . ($is_true ? 'yes' : 'no')));
			return;
		}
		if ($type == 'custom')
		{
			$html = view($this->getViewName($column['field']['type']),
				[ 'item' => $item, 'field_name' => $column['name'], 'field' => $column['field'] ] + $this->params)->render();
			$this->setText($sheet->getCell($position), $this->htmlToText($html));
			return;
		}

		if ($value === null || $value === '') return;

		if ($type == 'content-link')
		{
			$this->setLink($sheet, $position, $this->getContentUrl($value, $column['language']));
		}
		elseif ($type == 'image')
		{
			$path = implode('/', array_map('rawurlencode', explode('/', $value)));
			$this->setLink($sheet, $position, url('uploads/' . $this->params['route_prefix'] . '/' . $path));
		}
		elseif ($type == 'date')
		{
			$this->setDate($sheet->getCell($position), $value);
		}
		elseif (is_int($value) || is_float($value))
		{
			$sheet->getCell($position)->setValueExplicit($value, DataType::TYPE_NUMERIC);
		}
		else
		{
			$this->setText($sheet->getCell($position), $type == 'rich_text' ? $this->htmlToText($value) : (string)$value);
		}
	}

	// always as text, because values that start with = would otherwise be formulas
	protected function setText($cell, $value)
	{
		if ($value === '') return;

		// Excel counts characters in UTF-16, so e.g. emoji count as two; it can't open files with longer values
		if (strlen($value) > static::MAX_LENGTH)
		{
			$value = mb_convert_encoding($value, 'UTF-16LE', 'UTF-8');
			$value = mb_convert_encoding(mb_strcut($value, 0, static::MAX_LENGTH * 2, 'UTF-16LE'), 'UTF-8', 'UTF-16LE');
		}
		$cell->setValueExplicit($value, DataType::TYPE_STRING);
	}

	protected function setLink($sheet, array $position, $url)
	{
		if ($url === '') return;

		$cell = $sheet->getCell($position);
		$this->setText($cell, $url);

		if ($this->links_count++ < static::MAX_LINKS) $cell->getHyperlink()->setUrl($url);
	}

	protected function setDate($cell, $value)
	{
		if (!($value instanceof DateTimeInterface))
		{
			$timestamp = strtotime($value);
			if ($timestamp === false) return;
			$value = new DateTimeImmutable(date('Y-m-d H:i:s', $timestamp));
		}

		// Excel doesn't support older dates
		if ($value->format('Y') < 1900) $this->setText($cell, $value->format('Y-m-d'));
		else $cell->setValueExplicit(Date::PHPToExcel($value), DataType::TYPE_NUMERIC);
	}

	protected function getDateFormat()
	{
		$pattern = App::make('\Neonbug\Common\Helpers\FormatterHelper')->getShortDatePattern();

		// other tokens have a different meaning in Excel
		if (preg_match('/^(YYYY|MM?|DD?|[.\/\- ])+$/', $pattern) !== 1) $pattern = FormatterHelper::SHORT_DATE_PATTERN;
		return strtolower($pattern);
	}

	protected function getContentUrl($slug, $language)
	{
		$route_name = $this->params['route_prefix'] . '::slug::' . $slug . ($language === null ? '' : '::' . $language->locale);
		return (Route::has($route_name) ? route($route_name) : '');
	}

	protected function htmlToText($html)
	{
		$html = preg_replace('/<(script|style)\b.*?<\/\1>/is', '', $html);
		$html = preg_replace('/\s+/', ' ', $html); // line breaks don't mean anything in HTML
		$html = preg_replace('/<br\b[^>]*>|<\/(p|div|h[1-6]|li|tr|ul|ol|table|blockquote)>/i', "\n", $html);
		$html = preg_replace('/<\/t[dh]>/i', ' ', $html);

		$text = str_replace("\u{00A0}", ' ', html_entity_decode(strip_tags($html), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
		$text = preg_replace('/ *\n */', "\n", $text);
		return trim(preg_replace('/\n{3,}/', "\n\n", $text));
	}

}
