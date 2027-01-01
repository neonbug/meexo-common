<?php namespace Neonbug\Common\Traits;

/**
 * Each version of an item is a row in item's table. The main row (id_item is null) keeps item's id and always contains
 * the live version, if there is one. Other rows are old versions and drafts.
 *
 * Queries only return live versions, unless one of the scopes below is used.
 */
trait VersionTrait {

	public static function bootVersionTrait()
	{
		static::addGlobalScope('live', function($query) {
			$query->where($query->getModel()->getTable() . '.is_live', true);
		});
	}

	public function initializeVersionTrait()
	{
		$this->mergeCasts([ 'version' => 'integer', 'is_live' => 'boolean', 'is_draft' => 'boolean' ]);
	}

	// all versions of all items
	public function scopeWithVersions($query)
	{
		return $query->withoutGlobalScope('live');
	}

	// one row for each item, including items that haven't been live yet
	public function scopeMainRows($query)
	{
		return $query->withoutGlobalScope('live')->whereNull($this->getTable() . '.id_item');
	}

}
