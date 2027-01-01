<?php namespace Neonbug\Common\Helpers;

use App;
use Route;
use Neonbug\Common\Traits\VersionTraitInterface;

/**
 * Finds content links of items for the admin list
 */
class ContentLinkHelper {

	protected $languages = null;
	protected $slugs = []; // [ 'table_name' => [ id_language => [ id_row => 'slug' ] ] ]

	/**
	 * Returns links in all languages in this format: [ 'locale' => 'url' ], in the same order as tabs on the edit form.
	 * Url is empty if the item isn't accessible in that language.
	 */
	public function getLinks($item, $route_prefix)
	{
		if ($this->languages === null) $this->languages = App::make('LanguageRepository')->getAll();
		$current_language = App::make('Language');

		$links = [];
		foreach ($this->languages as $language)
		{
			// the item already has a slug in current language, which isn't necessarily saved as a resource
			$is_current = ($current_language != null && $current_language->id_language == $language->id_language);

			$links[$language->locale] = ($is_current ?
				$this->getUrl($route_prefix, $item, $item->slug) :
				$this->getUrl($route_prefix, $item, $this->getSlug($item, $language->id_language), '::' . $language->locale));
		}
		return $links;
	}

	public function getUrl($route_prefix, $item, $slug, $postfix = '')
	{
		if (mb_strlen(trim($slug ?? '')) == 0) return '';
		if ($item instanceof VersionTraitInterface && !$item->is_live) return ''; // another item can have the same slug

		// several items can have the same slug (e.g. news with dates in urls), but some packages only have routes with slugs
		foreach ([ 'item-' . $item->{$item->getKeyName()}, $slug ] as $name)
		{
			$route_name = $route_prefix . '::slug::' . $name . $postfix;
			if (Route::has($route_name)) return route($route_name);
		}
		return '';
	}

	// slugs are loaded for the whole table, so that lists don't need a query for each item
	protected function getSlug($item, $id_language)
	{
		$table_name = $item->getTableName();
		if (!isset($this->slugs[$table_name][$id_language]))
		{
			$this->slugs[$table_name][$id_language] =
				array_column(App::make('ResourceRepository')->getSlugs($id_language, $table_name), 'value', 'id_row');
		}
		return $this->slugs[$table_name][$id_language][$item->{$item->getKeyName()}] ?? null;
	}

}
