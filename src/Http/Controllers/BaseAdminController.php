<?php namespace Neonbug\Common\Http\Controllers;

use App;
use Request;
use Auth;
use Cache;
use DB;
use DateTimeInterface;
use Str;
use Neonbug\Common\Helpers\ItemCache;
use Neonbug\Common\Repositories\VersionRepository;

abstract class BaseAdminController extends \App\Http\Controllers\Controller {
	
	protected $admin_helper;
	private $slug_dates = null;
	
	public function __construct()
	{
		$this->admin_helper = App::make('\Neonbug\Common\Helpers\AdminHelper');
	}
	
	abstract protected function getModel();
	abstract protected function getRepository();
	abstract protected function getConfigPrefix();
	abstract protected function getRoutePrefix();
	abstract protected function getPackageName();
	abstract protected function getListTitle();
	abstract protected function getAddTitle();
	abstract protected function getEditTitle();

	protected function supportsVersions()
	{
		return config($this->getConfigPrefix() . '.versioning', false) === true && VersionRepository::canHaveVersions($this->getModel());
	}

	protected function getVersionRepository()
	{
		return App::make('\Neonbug\Common\Repositories\VersionRepository');
	}

	// also finds items that haven't been live yet
	protected function findItem($id)
	{
		return $this->getVersionRepository()->queryItems($this->getModel())->findOrFail($id);
	}

	// $number null returns the version that is opened by default
	protected function findVersion($item, $number = null)
	{
		$version_repo = $this->getVersionRepository();
		return ($number === null ? $version_repo->getVersionForEditing($item) : $version_repo->getVersion($item, $number)) ?? abort(404);
	}
	
	public function adminList()
	{
		return $this->admin_helper->adminList(
			$this->getPackageName(), 
			$this->getListTitle(), 
			config($this->getConfigPrefix() . '.list.fields'), 
			$this->getRoutePrefix(), 
			$this->getRepository(), 
			[], 
			config($this->getConfigPrefix() . '.list') + [
				'language_dependent_fields' => $this->getLanguageDependentFieldNames(), 
				'versioning'                => $this->supportsVersions()
			]
		);
	}
	
	protected function getLanguageDependentFieldNames()
	{
		return array_values(array_unique(array_merge(
			array_column(config($this->getConfigPrefix() . '.add.language_dependent_fields') ?? [], 'name'), 
			array_column(config($this->getConfigPrefix() . '.edit.language_dependent_fields') ?? [], 'name')
		)));
	}
	
	public function adminAdd()
	{
		return $this->admin_helper->adminAdd(
			$this->getPackageName(), 
			$this->getAddTitle(), 
			config($this->getConfigPrefix() . '.add.language_dependent_fields'), 
			config($this->getConfigPrefix() . '.add.language_independent_fields'), 
			session('messages', []), 
			$this->getRoutePrefix(), 
			$this->getModel(),
			config($this->getConfigPrefix() . '.supports_preview', true),
			$this->supportsVersions()
		);
	}
	
	public function adminAddPost()
	{
		$is_preview = (Request::input('preview') !== null);
		
		$model = $this->getModel();
		$item = new $model();
		
		return $this->adminAddPostHandle(
			$is_preview, 
			$item, 
			Request::input('field', []), //first level keys are language ids, second level are field names
			(Request::file('field') == null ? [] : Request::file('field')), //first level keys are language ids, second level are field names
			Auth::user()->id_user, 
			config($this->getConfigPrefix() . '.add.language_independent_fields'), 
			config($this->getConfigPrefix() . '.add.language_dependent_fields'), 
			$this->getRoutePrefix()
		);
	}
	
	protected function adminAddPostHandle($is_preview, $item, $fields, $files, $id_user, $lang_independent_fields, 
		$lang_dependent_fields, $route_prefix, $route_postfix = 'add')
	{
		if ($is_preview)
		{
			return $this->adminAddPreviewPost();
		}
		
		$retval = $this->admin_helper->handleAdminAddEdit(
			$fields, 
			$files, 
			$id_user, 
			$lang_independent_fields, 
			$lang_dependent_fields, 
			$route_prefix, 
			$this->getModel(),
			$item,
			$route_postfix,
			true,
			$this->getVersioning($item, $lang_independent_fields, $lang_dependent_fields, true)
		);
		
		ItemCache::forgetItems($this->getPackageName());
		
		return $retval;
	}
	
	private function adminAddPreviewPost()
	{
		$retval = $this->admin_helper->handleAdminPreview(
			Request::input('field', []), //first level keys are language ids, second level are field names
			(Request::file('field') == null ? [] : Request::file('field')), //first level keys are language ids, second level are field names
			Auth::user()->id_user, 
			config($this->getConfigPrefix() . '.add.language_independent_fields'), 
			config($this->getConfigPrefix() . '.add.language_dependent_fields'), 
			$this->getRoutePrefix()
		);
		
		return $retval;
	}
	
	public function adminEdit($id)
	{
		$item = $this->findItem($id);

		$versions = null;
		if ($this->supportsVersions())
		{
			$all = $this->getVersionRepository()->getVersions($item);
			$versions = [
				'opened'  => $this->findVersion($item, Request::query('version')),
				'all'     => $all,
				'authors' => $this->getVersionRepository()->getAuthors($all)
			];
		}

		return $this->admin_helper->adminEdit(
			$this->getPackageName(), 
			$this->getEditTitle(), 
			config($this->getConfigPrefix() . '.edit.language_dependent_fields'), 
			config($this->getConfigPrefix() . '.edit.language_independent_fields'), 
			session('messages', []), 
			$this->getRoutePrefix(), 
			$this->getModel(), 
			$item,
			config($this->getConfigPrefix() . '.supports_preview', true),
			$versions
		);
	}
	
	public function adminEditPost($id)
	{
		$is_preview = (Request::input('preview') !== null);

		$item = $this->findItem($id);
		
		return $this->adminEditPostHandle(
			$is_preview, 
			$item, 
			Request::input('field', []), //first level keys are language ids, second level are field names
			(Request::file('field') == null ? [] : Request::file('field')), //first level keys are language ids, second level are field names
			Auth::user()->id_user, 
			config($this->getConfigPrefix() . '.edit.language_independent_fields'), 
			config($this->getConfigPrefix() . '.edit.language_dependent_fields'), 
			$this->getRoutePrefix()
		);
	}
	
	protected function adminEditPostHandle($is_preview, $item, $fields, $files, $id_user, $lang_independent_fields, 
		$lang_dependent_fields, $route_prefix, $route_postfix = 'edit')
	{
		if ($is_preview)
		{
			return $this->adminEditPreviewPost($item->{$item->getKeyName()});
		}
		
		$retval = $this->admin_helper->handleAdminAddEdit(
			$fields, 
			$files, 
			$id_user, 
			$lang_independent_fields, 
			$lang_dependent_fields, 
			$route_prefix, 
			$this->getModel(),
			$item,
			$route_postfix,
			false,
			$this->getVersioning($item, $lang_independent_fields, $lang_dependent_fields, false)
		);
		
		ItemCache::forgetItem($this->getPackageName(), $item->{$item->getKeyName()});
		ItemCache::forgetItems($this->getPackageName());
		
		return $retval;
	}
	
	// see AdminHelper::handleAdminAddEdit
	private function getVersioning($item, $lang_independent_fields, $lang_dependent_fields, $is_add)
	{
		if (!$this->supportsVersions()) return null;

		$id_item = ($is_add ? -1 : $item->{$item->getKeyName()});
		return [
			'base'            => ($is_add ? null : $this->findVersion($item, Request::input('version'))),
			'is_draft'        => Request::input('draft') !== null,
			'find_taken_slug' => function($version, $texts) use ($id_item, $lang_independent_fields, $lang_dependent_fields) {
				return $this->findTakenSlug($version, $texts, $id_item, $lang_independent_fields, $lang_dependent_fields);
			}
		];
	}

	/**
	 * Returns a slug that is already used by another live item, or null if there are none
	 *
	 * @param array $texts [ id_language => [ 'field_name' => 'value' ] ]
	 */
	protected function findTakenSlug($version, $texts, $id_item, $lang_independent_fields, $lang_dependent_fields)
	{
		$this->slug_dates = [];
		foreach ($lang_independent_fields as $field)
		{
			if ($field['type'] != 'date') continue;
			$value = $version->{$field['name']};
			$this->slug_dates[$field['name']] = ($value instanceof DateTimeInterface ? $value->format('Y-m-d') : (string)$value);
		}

		try
		{
			foreach ($lang_dependent_fields as $field)
			{
				if ($field['type'] != 'slug') continue;
				foreach ($texts as $id_language=>$values)
				{
					$slug = $values[$field['name']] ?? '';
					if ($slug != '' && $this->slugExists($id_language, $slug, $id_item, $field['name'])) return $slug;
				}
			}
		}
		finally
		{
			$this->slug_dates = null;
		}
		return null;
	}

	public function adminMakeLivePost()
	{
		if (!$this->supportsVersions()) abort(404);

		$item    = $this->findItem(Request::input('id'));
		$id      = $item->{$item->getKeyName()};
		$version = $this->findVersion($item, intval(Request::input('version')));

		$taken_slug = $this->findTakenSlug(
			$version,
			App::make('ResourceRepository')->getValues($version->getTableName(), $version->{$version->getKeyName()}),
			$id,
			config($this->getConfigPrefix() . '.edit.language_independent_fields'),
			config($this->getConfigPrefix() . '.edit.language_dependent_fields')
		);
		$redirect = redirect(route($this->getRoutePrefix() . '::admin::edit', [ $id, 'version' => $version->version ]));
		if ($taken_slug !== null)
		{
			return $redirect->withErrors([ 'general' => trans('common::admin.versions.errors.slug-not-live', [ 'slug' => $taken_slug ]) ]);
		}

		DB::transaction(function() use ($item, $version) {
			$this->getVersionRepository()->makeLive($item, $version->version);
		});

		ItemCache::forgetItem($this->getPackageName(), $id);
		ItemCache::forgetItems($this->getPackageName());

		return $redirect->with([
			'messages' => [ trans('common::admin.versions.messages.made-live', [ 'version' => $version->version ]) ]
		]);
	}

	public function adminPreviewVersion($id, $version)
	{
		if (!$this->supportsVersions() || config($this->getConfigPrefix() . '.supports_preview', true) !== true) abort(404);

		$version = $this->findVersion($this->findItem($id), $version);
		$id_row  = $version->{$version->getKeyName()};
		$texts   = App::make('ResourceRepository')->getValues($version->getTableName(), $id_row);

		// the same data as in AdminHelper::handleAdminPreview; values of language independent fields are already in the row
		$key = Str::random(10);
		Cache::put($this->getRoutePrefix() . '::admin::preview::' . $key, [
			'id_item'                         => $id_row,
			'fields'                          => $texts,
			'id_user'                         => Auth::user()->id_user,
			'allowed_lang_independent_fields' => [],
			'allowed_lang_dependent_fields'   => array_values(array_unique(array_merge([], ...array_map('array_keys', array_values($texts)))))
		], 10 * 60);

		return redirect(route($this->getRoutePrefix() . '::preview', [ $key ]));
	}

	private function adminEditPreviewPost($id)
	{
		$item = $this->findItem($id);
		if ($this->supportsVersions())
		{
			$version = $this->findVersion($item, Request::input('version'));
			$id      = $version->{$version->getKeyName()};
		}

		$retval = $this->admin_helper->handleAdminPreview(
			Request::input('field', []), //first level keys are language ids, second level are field names
			(Request::file('field') == null ? [] : Request::file('field')), //first level keys are language ids, second level are field names
			Auth::user()->id_user, 
			config($this->getConfigPrefix() . '.add.language_independent_fields'), 
			config($this->getConfigPrefix() . '.add.language_dependent_fields'), 
			$this->getRoutePrefix(), 
			$id
		);
		
		return $retval;
	}
	
	public function adminDeletePost()
	{
		$model = $this->getModel();
		
		$id   = Request::input('id');
		$item = $this->findItem($id);
		
		$this->admin_helper->deleteItem($id, $model, $item->getKeyName());
		
		ItemCache::forgetItem($this->getPackageName(), $item->{$item->getKeyName()});
		ItemCache::forgetItems($this->getPackageName());
		
		return [ 'success' => true ];
	}
	
	public function adminCheckSlugPost()
	{
		$id_language = Request::input('id_language');
		$value       = Request::input('value');
		$name        = Request::input('name', 'slug');
		$id_item     = Request::input('id_item') ?? -1; //-1 when adding a new item
		
		$valid = !$this->slugExists($id_language, $value, $id_item, $name);
		
		return [ 'valid' => $valid ];
	}

	// values of item's date fields, in case slugs only have to be unique within a date
	protected function getSlugDates()
	{
		if ($this->slug_dates !== null) return $this->slug_dates;

		$dates = Request::input('dates', []);
		return (is_array($dates) ? $dates : []);
	}

	// packages can override this if slugs can repeat (see getSlugDates)
	protected function slugExists($id_language, $slug, $id_item, $field_name)
	{
		return App::make('ResourceRepository')
			->slugExists($this->getRoutePrefix(), $id_language, $slug, $id_item, $field_name);
	}
	
	public function adminSaveItemOrderPost()
	{
		$model = $this->getModel();
		$interfaces = class_implements($model);
		if (!array_key_exists('Neonbug\Common\Traits\OrdTraitInterface', $interfaces)) return [ 'success' => false ];
		
		$ids = Request::input('ids');
		if ($ids === null || $ids == '') {
			return [ 'success' => false ];
		}
		
		$ids = explode(',', $ids);
		
		$ord = 0;
		foreach ($ids as $id) {
			$item = $this->getVersionRepository()->queryItems($model)->find($id);
			if ($item === null) continue;
			
			$ord_fields = $model::getOrdFields();
			if (!is_array($ord_fields) || sizeof($ord_fields) == 0) continue;
			
			$ord += 10;
			foreach ($ord_fields as $ord_field) {
				$item->$ord_field = $ord;
			}
			$item->save();
			
			ItemCache::forgetItem($this->getPackageName(), $item->{$item->getKeyName()});
		}
		
		ItemCache::forgetItems($this->getPackageName());
		
		return [ 'success' => true ];
	}
	
}
