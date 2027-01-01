<?php namespace Neonbug\Common\Providers;

use \Illuminate\Routing\Router as Router;
use Neonbug\Common\Repositories\VersionRepository;

abstract class BaseServiceProvider extends \Illuminate\Support\ServiceProvider {

	/**
	 * The paths that should be published.
	 *
	 * @var array
	 */
	protected static $publishesAdmin = [];

	/**
	 * The paths that should be published by group.
	 *
	 * @var array
	 */
	protected static $publishGroupsAdmin = [];
	
	/**
	 * Define your route model bindings, pattern filters, etc.
	 *
	 * @return void
	 */
	public function boot()
	{
		self::bootTraits();
	}
	
	/**
	 * Has to be called from register() in packages that support versions
	 *
	 * @param  string|null  $model  class name; null if package's config doesn't exist
	 * @return void
	 */
	protected function registerVersions($model)
	{
		VersionRepository::registerModel($model);
	}

	/**
	 * Adds routes for the list of versions; has to be called in package's admin group
	 *
	 * @return void
	 */
	protected function setVersionRoutes($router)
	{
		$router->get('preview-version/{id}/{version}', [
			'as'   => static::PREFIX . '::admin::preview-version',
			'uses' => static::ADMIN_CONTROLLER . '@adminPreviewVersion'
		]);

		$router->post('make-live', [
			'as'   => static::PREFIX . '::admin::make-live',
			'uses' => static::ADMIN_CONTROLLER . '@adminMakeLivePost'
		]);
	}

	/**
	 * Boot all of the bootable traits on the ServiceProvider.
	 *
	 * @return void
	 */
	protected static function bootTraits()
	{
		foreach (class_uses_recursive(get_called_class()) as $trait) {
			if (method_exists(get_called_class(), $method = 'boot'.class_basename($trait))) {
				forward_static_call([get_called_class(), $method]);
				//$this->$method();
			}
		}
	}

	/**
	 * Register paths to be published by the publish command.
	 *
	 * @param  array  $paths
	 * @param  string  $group
	 * @return void
	 */
	protected function publishesAdmin(array $paths, $group = null)
	{
		$class = get_class($this);

		if ( ! array_key_exists($class, static::$publishesAdmin))
		{
			static::$publishesAdmin[$class] = [];
		}

		static::$publishesAdmin[$class] = array_merge(static::$publishesAdmin[$class], $paths);

		if ($group)
		{
			static::$publishGroupsAdmin[$group] = $paths;
		}
	}

	/**
	 * Get the paths to publish.
	 *
	 * @param  string  $provider
	 * @param  string  $group
	 * @return array
	 */
	public static function pathsToPublishAdmin($provider = null, $group = null)
	{
		if ($provider && $group) {
			if (empty(static::$publishesAdmin[$provider]) || empty(static::$publishGroupsAdmin[$group])) {
				return [];
			}

			return array_intersect(static::$publishesAdmin[$provider], static::$publishGroupsAdmin[$group]);
		}

		if ($group && array_key_exists($group, static::$publishGroupsAdmin)) {
			return static::$publishGroupsAdmin[$group];
		}

		if ($provider && array_key_exists($provider, static::$publishesAdmin)) {
			return static::$publishesAdmin[$provider];
		}

		if ($group || $provider)
		{
			return [];
		}

		$paths = [];

		foreach (static::$publishesAdmin as $class => $publish)
		{
			$paths = array_merge($paths, $publish);
		}

		return $paths;
	}
}
