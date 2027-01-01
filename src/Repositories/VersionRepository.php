<?php namespace Neonbug\Common\Repositories;

use DB;
use Neonbug\Common\Models\User;
use Neonbug\Common\Traits\VersionTraitInterface;

/**
 * Stores versions of items; see VersionTrait for how they're kept in tables
 */
class VersionRepository {

	// columns that belong to a row, and aren't a part of version's contents
	const ROW_COLUMNS = [ 'id_item', 'is_live' ];

	protected static $models = []; // [ 'table_name' => class name ]

	//== models ==

	/**
	 * Has to be called while registering service providers, since slugs of all tables are loaded while booting
	 */
	public static function registerModel($model)
	{
		if (static::hasVersionColumns($model)) static::$models[$model::getTableName()] = $model;
	}

	public static function getModels()
	{
		return static::$models;
	}

	public static function hasVersionColumns($model)
	{
		return $model !== null && is_subclass_of($model, VersionTraitInterface::class);
	}

	/**
	 * Images of galleries are deleted along with their files, so old versions couldn't show them
	 */
	public static function canHaveVersions($model)
	{
		return static::hasVersionColumns($model) &&
			!is_subclass_of($model, '\Neonbug\Gallery\Traits\GalleryImagesTraitInterface');
	}

	//== reading ==

	/**
	 * Returns a query for items, including those that haven't been live yet
	 */
	public function queryItems($model)
	{
		return (static::hasVersionColumns($model) ? $model::mainRows() : $model::query());
	}

	/**
	 * Returns a version as if it was the item itself; $id can belong to any version
	 */
	public function findForPreview($model, $id)
	{
		if (!static::hasVersionColumns($model)) return $model::findOrFail($id);

		$item = $model::withVersions()->findOrFail($id);
		if ($item->id_item !== null) $item->{$item->getKeyName()} = $item->id_item;
		return $item;
	}

	/**
	 * Returns all versions of an item, newest first
	 */
	public function getVersions($item)
	{
		return $this->queryVersions($item)->orderByDesc('version')->get();
	}

	/**
	 * Returns null if the version doesn't exist; $number null returns the newest one
	 */
	public function getVersion($item, $number = null)
	{
		$query = $this->queryVersions($item);
		if ($number !== null) $query->where('version', intval($number));
		return $query->orderByDesc('version')->first();
	}

	/**
	 * Returns the newest version if it's a draft, otherwise the live one. If an older version was made live again, newer ones
	 * that used to be live shouldn't be edited by mistake.
	 */
	public function getVersionForEditing($item)
	{
		$newest = $this->getVersion($item);
		return ($newest->is_draft || !$item->is_live ? $newest : $this->getVersion($item, $item->version));
	}

	/**
	 * Returns names of users who saved the versions in this format: [ id_user => 'name' ]
	 */
	public function getAuthors($versions)
	{
		return User::whereIn('id_user', $versions->pluck('version_id_user')->filter()->unique()->values())->get()
			->mapWithKeys(function($user) { return [ $user->id_user => ($user->name ?: $user->username) ]; })->all();
	}

	/**
	 * Returns items whose newest version is a draft in this format: [ id => 'draft' (the item hasn't been live yet) or 'newer' ]
	 */
	public function getStates($model, $items, $include_newer = true)
	{
		$newest = (!$include_newer ? [] : $model::withVersions()->whereNotNull('id_item')->groupBy('id_item')
			->selectRaw('id_item, max(version) as newest_version, max(case when is_draft then version end) as newest_draft')
			->toBase()->get()->filter(function($row) { return $row->newest_draft == $row->newest_version; })
			->pluck('newest_draft', 'id_item'));

		$states = [];
		foreach ($items as $item)
		{
			$id = $item->{$item->getKeyName()};
			if (!$item->is_live) $states[$id] = 'draft';
			elseif (($newest[$id] ?? 0) > $item->version) $states[$id] = 'newer';
		}
		return $states;
	}

	protected function queryVersions($item)
	{
		$key = $item->getKeyName();
		$id  = $item->$key;
		return $item::withVersions()->where(function($query) use ($key, $id) {
			$query->where($key, $id)->orWhere('id_item', $id);
		});
	}

	//== writing ==

	/**
	 * Prepares a row for a new version and returns it. It has the same contents as $base, which the caller then changes.
	 * Needs a transaction.
	 */
	public function createVersion($item, $base, $is_live, $id_user)
	{
		$main   = $this->lock($item);
		$key    = $main->getKeyName();
		$values = [
			'version'         => $this->queryVersions($main)->max('version') + 1,
			'version_id_user' => $id_user,
			'is_draft'        => !$is_live
		];

		// live version stays where it is, so that item's id always leads to it
		if (!$is_live && $main->is_live)
		{
			$id = $this->copyRow($base, [ 'id_item' => $main->$key, 'is_live' => false ] + $values);
			return $main::withVersions()->findOrFail($id);
		}

		$this->copyRow($main, [ 'id_item' => $main->$key, 'is_live' => false ]);
		if ($base->$key != $main->$key)
		{
			$this->updateRow($main, $this->getContents($base));
			$this->deleteTexts($main, $main->$key);
			$this->copyTexts($main, $base->$key, $main->$key);
		}
		$this->updateRow($main, [ 'is_live' => $is_live ] + $values);

		return $main::withVersions()->findOrFail($main->$key);
	}

	/**
	 * Makes a version live by switching contents of its row with the main one. Needs a transaction.
	 */
	public function makeLive($item, $number)
	{
		$main    = $this->lock($item);
		$version = $this->getVersion($main, $number);
		$key     = $main->getKeyName();

		if ($version->$key != $main->$key)
		{
			$main_contents = $this->getContents($main);
			$this->updateRow($main, $this->getContents($version));
			$this->updateRow($version, $main_contents);

			$temp_id = -$main->$key; // not used by any row
			$this->moveTexts($main, $main->$key, $temp_id);
			$this->moveTexts($main, $version->$key, $main->$key);
			$this->moveTexts($main, $temp_id, $version->$key);
		}
		$this->updateRow($main, [ 'is_live' => true, 'is_draft' => false ]);
	}

	/**
	 * Returns ids of all rows that belong to an item
	 */
	public function getRowIds($model, $id)
	{
		$item = $this->queryItems($model)->find($id);
		return ($item === null ? [] : $this->queryVersions($item)->pluck($item->getKeyName())->all());
	}

	// two versions can't be saved at the same time, because they'd get the same number
	protected function lock($item)
	{
		return $item::mainRows()->lockForUpdate()->findOrFail($item->{$item->getKeyName()});
	}

	// items can also contain texts, which aren't columns, so rows are read from the database
	protected function getRow($item)
	{
		$values = (array)$this->queryRow($item)->first();
		unset($values[$item->getKeyName()]);
		return $values;
	}

	protected function getContents($item)
	{
		return array_diff_key($this->getRow($item), array_flip(static::ROW_COLUMNS));
	}

	protected function queryRow($item)
	{
		return DB::table($item->getTable())->where($item->getKeyName(), $item->{$item->getKeyName()});
	}

	protected function updateRow($item, array $values)
	{
		$this->queryRow($item)->update($values);
	}

	protected function copyRow($item, array $changes)
	{
		$key = $item->getKeyName();
		$id  = DB::table($item->getTable())->insertGetId($changes + $this->getRow($item), $key);
		$this->copyTexts($item, $item->$key, $id);
		return $id;
	}

	//== texts ==

	protected function queryTexts($item, $id)
	{
		return DB::table('resource')->where('table_name', $item->getTable())->where('id_row', $id);
	}

	protected function copyTexts($item, $from_id, $to_id)
	{
		$rows = $this->queryTexts($item, $from_id)->get()->map(function($row) use ($to_id) {
			$row = (array)$row;
			unset($row['id_resource']);
			return [ 'id_row' => $to_id ] + $row;
		})->all();
		if (sizeof($rows) > 0) DB::table('resource')->insert($rows);
	}

	protected function moveTexts($item, $from_id, $to_id)
	{
		$this->queryTexts($item, $from_id)->update([ 'id_row' => $to_id ]);
	}

	protected function deleteTexts($item, $id)
	{
		$this->queryTexts($item, $id)->delete();
	}

}
