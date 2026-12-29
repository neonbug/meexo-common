<?php namespace Neonbug\Common\Helpers;

use App;
use Cache;

/**
 * Keys of items cached by packages. Cached items contain values in one language, so each language has its own key.
 */
class ItemCache {

	public static function itemsKey($package_name)
	{
		return static::addLanguage($package_name . '::items', App::make('Language')->id_language);
	}

	public static function itemKey($package_name, $id)
	{
		return static::addLanguage($package_name . '::item::' . $id, App::make('Language')->id_language);
	}

	public static function forgetItems($package_name)
	{
		static::forget($package_name . '::items');
	}

	public static function forgetItem($package_name, $id)
	{
		static::forget($package_name . '::item::' . $id);
	}

	protected static function forget($key)
	{
		Cache::forget($key); // still used by site packages created before keys contained a language

		foreach (App::make('LanguageRepository')->getAll() as $language)
		{
			Cache::forget(static::addLanguage($key, $language->id_language));
		}
	}

	protected static function addLanguage($key, $id_language)
	{
		return $key . '::language::' . $id_language;
	}

}
