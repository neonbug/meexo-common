<?php namespace Neonbug\Common\Repositories;

use \Neonbug\Common\Models\Resource as Resource;

class ResourceRepository {
	
	var $cached_slugs = []; // keys are language ids
	
	public function getSlugs($id_language, $table_name)
	{
		if (!array_key_exists($id_language, $this->cached_slugs))
		{
			$resources = Resource::where('id_language', $id_language)
				->where('column_name', 'slug')
				->where('value', '!=', '')
				->where(function($query) { $this->onlyLive($query); })
				->toBase() // plain rows load much faster than models
				->get([ 'table_name', 'id_row', 'value' ]);
			$this->cached_slugs[$id_language] = array();
			foreach ($resources as $resource)
			{
				if (!array_key_exists($resource->table_name, $this->cached_slugs[$id_language]))
				{
					$this->cached_slugs[$id_language][$resource->table_name] = array();
				}
				$this->cached_slugs[$id_language][$resource->table_name][] = $resource;
			}
		}
		
		return (
			array_key_exists($table_name, $this->cached_slugs[$id_language]) ? 
				$this->cached_slugs[$id_language][$table_name] : 
				array()
		);
	}
	
	// skips texts of old versions and drafts
	protected function onlyLive($query)
	{
		$this->filterRows($query, function($rows, $table) { $rows->where($table . '.is_live', true); });
	}

	// skips texts of old versions and drafts, except for drafts of items that haven't been live yet
	protected function onlyMainRows($query)
	{
		$this->filterRows($query, function($rows, $table) { $rows->whereNull($table . '.id_item'); });
	}

	// only affects tables with versions
	protected function filterRows($query, $filter)
	{
		foreach (VersionRepository::getModels() as $table=>$model)
		{
			$query->where(function($query) use ($table, $model, $filter) {
				$query->where('resource.table_name', '!=', $table)
					->orWhereExists(function($rows) use ($table, $model, $filter) {
						$rows->from($table)->whereColumn($table . '.' . (new $model())->getKeyName(), 'resource.id_row');
						$filter($rows, $table);
					});
			});
		}
	}

	public function slugExists($table_name, $id_language, $value, $id_row = -1, $name = 'slug')
	{
		$query = Resource::where('id_language', $id_language)
			->where('column_name', $name)
			->where('value', $value)
			->where('table_name', $table_name)
			->where(function($query) { $this->onlyLive($query); });
		
		if ($id_row != -1)
		{
			$query = $query->where('id_row', '!=', $id_row);
		}
		
		return ($query->count() > 0);
	}
	
	/*
	$values should be in this format:
	[
		id_language1 => [
			'column_name1' => 'field value', 
			'column_name2' => 'field value'
		], 
		id_language2 => [
			...
		], 
		...
	]
	*/
	public function setValues($table_name, $id_row, Array $values)
	{
		if (!is_numeric($id_row)) return;
		
		$column_names = [];
		foreach ($values as $id_language=>$fields)
		{
			$column_names = array_merge($column_names, array_keys($fields));
		}
		$column_names = array_unique($column_names);
		if (sizeof($column_names) == 0) return;
		
		$resources = Resource::where('table_name', $table_name)
			->where('id_row', $id_row)
			->whereIn('column_name', $column_names)
			->get();
		
		foreach ($values as $id_language=>$value_item)
		{
			foreach ($value_item as $column_name=>$value)
			{
				$found = false;
				foreach ($resources as $resource)
				{
					if ($column_name == $resource->column_name && $id_language == $resource->id_language)
					{
						$resource->value = $value;
						$resource->save();
						
						$found = true;
						break;
					}
				}
				
				if (!$found)
				{
					$resource = new Resource();
					$resource->id_language = $id_language;
					$resource->table_name  = $table_name;
					$resource->column_name = $column_name;
					$resource->value       = $value;
					$resource->id_row      = $id_row;
					$resource->save();
				}
			}
		}
	}
	
	//TODO maybe move these two functions somewhere else?
	public function inflateObjectWithValues($obj, $id_language)
	{
		if (!is_numeric($obj->{$obj->getKeyName()})) return;
		
		$resources = Resource::where('table_name', $obj->getTableName())
			->where('id_row', $obj->{$obj->getKeyName()})
			->where('id_language', $id_language)
			->get();
		
		foreach ($resources as $resource)
		{
			$column_name = $resource->column_name;
			$value       = $resource->value;
			
			$obj->$column_name = $value;
		}
	}
	// $column_names limits which columns are loaded; null loads all of them
	public function inflateObjectsWithValues($objects, $id_language, $column_names = null)
	{
		$ids = [];
		$id_to_idx = [];
		
		$table_name = null;
		for ($i=0; $i<sizeof($objects); $i++)
		{
			if ($table_name == null) $table_name = $objects[$i]->getTableName();
			$id = $objects[$i]->{$objects[$i]->getKeyName()};
			
			if (!is_numeric($id)) continue;
			
			$ids[]          = $id;
			$id_to_idx[$id] = $i;
		}
		
		if ($table_name == null) return;
		
		$resources = Resource::where('table_name', $table_name)
			->whereIn('id_row', $ids)
			->where('id_language', $id_language)
			->when($column_names !== null, function($query) use ($column_names) {
				$query->whereIn('column_name', $column_names);
			})
			->toBase()
			->get([ 'id_row', 'column_name', 'value' ]);
		
		foreach ($resources as $resource)
		{
			$column_name = $resource->column_name;
			$value       = $resource->value;
			$id_row      = $resource->id_row;
			
			if (!array_key_exists($id_row, $id_to_idx)) continue;
			
			$objects[$id_to_idx[$id_row]]->$column_name = $value;
		}
	}
	
	/*
	returns values in this format:
	[
		id_language1 => [
			'column_name1' => 'field value', 
			'column_name2' => 'field value'
		], 
		id_language2 => [
			...
		], 
		...
	]
	 */
	public function getValues($table_name, $id_row)
	{
		if (!is_numeric($id_row)) return [];
		
		$resources = Resource::where('table_name', $table_name)
			->where('id_row', $id_row)
			->get();
		
		$values = [];
		foreach ($resources as $resource)
		{
			if (!array_key_exists($resource->id_language, $values))
			{
				$values[$resource->id_language] = [];
			}
			$values[$resource->id_language][$resource->column_name] = $resource->value;
		}
		
		return $values;
	}
	
	// returns names of columns that have at least one saved value
	public function getColumnNames($table_name)
	{
		return Resource::where('table_name', $table_name)->distinct()->pluck('column_name')->all();
	}
	
	// returns values of all rows in this format: [ id_row => [ id_language => [ 'column_name' => 'field value' ] ] ]
	public function getTableValues($table_name, Array $column_names)
	{
		$resources = Resource::where('table_name', $table_name)
			->whereIn('column_name', $column_names)
			->where(function($query) { $this->onlyMainRows($query); })
			->toBase()
			->get([ 'id_row', 'id_language', 'column_name', 'value' ]);
		
		$values = [];
		foreach ($resources as $resource)
		{
			$values[$resource->id_row][$resource->id_language][$resource->column_name] = $resource->value;
		}
		
		return $values;
	}
	
	public function deleteValues($table_name, Array $id_rows)
	{
		foreach ($id_rows as $id_row) {
			if (!is_numeric($id_row)) return;
		}
		
		Resource::where('table_name', $table_name)
			->whereIn('id_row', $id_rows)
			->delete();
	}
	
}
