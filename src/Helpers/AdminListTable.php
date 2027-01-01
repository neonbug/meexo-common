<?php namespace Neonbug\Common\Helpers;

use App;
use Collator;
use Route;
use CroppaExt;
use DateTimeInterface;
use Neonbug\Common\Traits\OrdTraitInterface;

/**
 * Prepares items for the admin list, which is drawn, sorted, filtered and paged in the browser.
 *
 * Built-in field types are sent as plain values and drawn by list.js, because rendering a view for each cell is slow.
 * Views are only rendered for custom field types, and for built-in ones which have been overridden by the site.
 */
class AdminListTable {

	const PAGE_SIZES        = [ 25, 50, 100 ];
	const DEFAULT_PAGE_SIZE = 25;
	const BUILT_IN_TYPES    = [ 'text', 'date', 'boolean', 'image', 'content-link' ];

	protected $params;
	protected $fields;
	protected $options;
	protected $views = []; // view names for fields, or null if they're drawn in the browser

	/**
	 * @param array $params  the same parameters as passed to the list view
	 * @param array $options list config; page_size and default_sort (e.g. [ 'title' => 'asc' ], or false to keep the
	 *                       order of items returned from the repository) are used here
	 */
	public function __construct(array $params, array $options = [])
	{
		$this->params  = $params;
		$this->fields  = $params['fields'];
		$this->options = $options;

		foreach ($this->fields as $field_name=>$field)
		{
			$this->views[$field_name] = ($this->isDrawnInBrowser($field['type']) ? null : $this->getViewName($field['type']));
		}
	}

	protected function getViewName($type)
	{
		return (stripos($type, '::') !== false ? $type : 'common_admin::list_fields.' . $type);
	}

	protected function isDrawnInBrowser($type)
	{
		if (!in_array($type, static::BUILT_IN_TYPES)) return false;
		if (!static::isPackageView($this->getViewName($type))) return false;

		// other tokens (e.g. names of months) are only supported by the formatter
		return ($type != 'date' || preg_match('/^(?!.*(MMM|DDD))(YYYY|MM?|DD?|[^A-Za-z\[\\\\])+$/u', $this->getDatePattern()) === 1);
	}

	/**
	 * Returns false if the view has been overridden by the site
	 */
	public static function isPackageView($view_name)
	{
		$package_dir = realpath(__DIR__ . '/../resources');
		$path = (view()->exists($view_name) ? realpath(view()->getFinder()->find($view_name)) : false);

		return ($path !== false && strpos($path, $package_dir . DIRECTORY_SEPARATOR) === 0);
	}

	protected function getDatePattern()
	{
		return App::make('\Neonbug\Common\Helpers\FormatterHelper')->getShortDatePattern();
	}

	/**
	 * Returns names of language dependent columns that have to be loaded, or null if all of them do
	 */
	public function getColumnNames()
	{
		// we don't know what custom views use
		if (sizeof(array_filter($this->views)) > 0) return null;

		return array_merge(array_keys($this->fields), [ 'slug' ]); // slug is used by content links
	}

	protected function getOrdFields($items)
	{
		$item = $items->first();
		if (!($item instanceof OrdTraitInterface) || !$this->hasManualOrder()) return [];

		$ord_fields = $item::getOrdFields();
		return (is_array($ord_fields) ? $ord_fields : []);
	}

	protected function hasManualOrder()
	{
		return Route::has($this->params['package_name'] . '::admin::save-item-order');
	}

	/**
	 * Sorts by manual order if the package supports it, otherwise newest first
	 */
	public function sortItems($items)
	{
		$items = collect($items);
		if ($items->isEmpty()) return $items;

		$key_name   = $items->first()->getKeyName();
		$ord_fields = $this->getOrdFields($items);
		if (sizeof($ord_fields) > 0)
		{
			$ord_field = reset($ord_fields);
			return $items->sortBy([ [ $ord_field, 'asc' ], [ $key_name, 'asc' ] ])->values();
		}

		if (array_key_exists('default_sort', $this->options) && $this->options['default_sort'] === false) return $items->values();

		return $items->sortByDesc($key_name)->values();
	}

	/**
	 * Returns config for list.js
	 */
	public function getConfig($items)
	{
		$key_name = ($items->isEmpty() ? null : $items->first()->getKeyName());
		
		$columns = [];
		foreach ($this->fields as $field_name=>$field)
		{
			$columns[] = [
				'name'      => $field_name,
				'title'     => trans($this->params['package_name'] . '::admin.list.field-title.' . $field_name),
				'is_id'     => $field_name === $key_name, 
				'width'     => (empty($field['column_width']) ? null : intval($field['column_width'])), // null is dynamic
				'type'      => $field['type'],
				'html'      => $this->views[$field_name] !== null,
				'important' => !array_key_exists('important', $field) || $field['important'] === true
			];
		}

		$manual_order = $this->hasManualOrder();
		$page_size    = (array_key_exists('page_size', $this->options) ? intval($this->options['page_size']) :
			static::DEFAULT_PAGE_SIZE);

		$page_sizes = static::PAGE_SIZES;
		if ($page_size > 0) $page_sizes[] = $page_size;
		$page_sizes = array_values(array_unique($page_sizes));
		sort($page_sizes);

		return [
			'columns'      => $columns,
			'rows'         => $items->map(function($item) use ($key_name) { return $this->getRow($item, $key_name); })->all(),
			'default_sort' => $this->getDefaultSort($key_name, $manual_order),
			'manual_order' => $manual_order,
			'ord_fields'   => $this->getOrdFields($items),
			'page_size'    => ($manual_order ? 0 : $page_size), // 0 shows all items, since only visible ones can be reordered
			'page_sizes'   => $page_sizes,
			'date_pattern' => $this->getDatePattern(),
			'locale'       => $this->getLocale()
		];
	}

	protected function getLocale()
	{
		$language = App::make('AdminLanguage');
		return ($language == null ? config('app.admin_default_locale') : $language->locale);
	}

	protected function getDefaultSort($key_name, $manual_order)
	{
		if ($manual_order) return null;

		$sort = (array_key_exists('default_sort', $this->options) ? $this->options['default_sort'] : [ $key_name => 'desc' ]);
		if (!is_array($sort) || sizeof($sort) == 0) return null;

		$field_name = array_keys($sort)[0];
		if (!array_key_exists($field_name, $this->fields)) return null;

		return [ 'name' => $field_name, 'desc' => strtolower($sort[$field_name]) == 'desc' ];
	}

	/**
	 * Sorts items the same way as list.js does when the list is opened
	 */
	public function sortItemsAsShown($items)
	{
		$items = $this->sortItems($items);
		$sort  = ($items->isEmpty() ? null : $this->getDefaultSort($items->first()->getKeyName(), $this->hasManualOrder()));
		if ($sort === null) return $items;

		$collator = new Collator($this->getLocale());
		$collator->setAttribute(Collator::NUMERIC_COLLATION, Collator::ON);

		$values = $items->map(function($item) use ($sort) { return $this->getSortValue($item, $sort['name']); })->all();
		$keys   = array_keys($values);
		usort($keys, function($a, $b) use ($values, $sort, $collator) {
			$x = $values[$a];
			$y = $values[$b];
			$order = (is_string($x) || is_string($y) ? $collator->compare((string)$x, (string)$y) : $x <=> $y);
			return ($sort['desc'] ? -$order : $order);
		});

		return collect($keys)->map(function($key) use ($items) { return $items[$key]; });
	}

	protected function getSortValue($item, $field_name)
	{
		$field = $this->fields[$field_name];
		$value = $this->getValue($item, $field_name, $field);
		if ($field['type'] == 'content-link') return implode(' ', $value);
		return ($value === null ? trim(strip_tags($this->renderView($item, $field_name, $field))) : $value);
	}

	// first element is item's id, followed by values of columns
	protected function getRow($item, $key_name)
	{
		$row = [ $item->$key_name ];
		foreach ($this->fields as $field_name=>$field)
		{
			$value = $this->getValue($item, $field_name, $field);
			$row[] = ($this->views[$field_name] === null ? $value :
				[ $value, $this->renderView($item, $field_name, $field) ]);
		}
		return $row;
	}

	// values of built-in types can be sorted and filtered; for custom ones text from their views is used instead
	protected function getValue($item, $field_name, $field)
	{
		if (!in_array($field['type'], static::BUILT_IN_TYPES)) return null;

		if ($field['type'] == 'content-link')
		{
			return App::make('\Neonbug\Common\Helpers\ContentLinkHelper')->getLinks($item, $this->params['route_prefix']);
		}

		$value = $item->$field_name;
		if ($field['type'] == 'boolean') return ($value === true || $value === 1);
		if ($value === null || $value === '') return '';

		if ($field['type'] == 'date')
		{
			$timestamp = ($value instanceof DateTimeInterface ? $value->getTimestamp() : strtotime($value));
			return ($timestamp === false ? '' : date('Y-m-d H:i:s', $timestamp));
		}
		if ($field['type'] == 'image')
		{
			if ($this->views[$field_name] !== null) return '';
			return CroppaExt::url_resize('uploads/' . $this->params['route_prefix'] . '/' . $value,
				array_key_exists('width', $field) ? $field['width'] : 180);
		}

		return (is_int($value) || is_float($value) ? $value : (string)$value);
	}

	protected function renderView($item, $field_name, $field)
	{
		return trim(view($this->views[$field_name], [ 'item' => $item, 'field_name' => $field_name, 'field' => $field ] +
			$this->params)->render());
	}

}
