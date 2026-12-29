<?php namespace Neonbug\Common\FileManager;

use Symfony\Component\HttpFoundation\File\UploadedFile;

/**
 * Connects File & Image Manager (see lib/fileimagemanager) to the site.
 */
class FileManager {

	const ASSETS_DIR = 'vendor/common/admin_assets/js/fileimagemanager';

	/**
	 * @param  string  $type  upload directory from the config, e.g. images
	 */
	public function hasType($type)
	{
		return isset(config('neonbug.file_manager.types')[$type]);
	}

	/**
	 * @return \RFM\App
	 */
	public function createApp($type)
	{
		$settings = $this->getSettings($type);

		foreach ([ $settings['current_path'], $settings['thumbs_base_path'] ] as $dir)
		{
			if (!is_dir($dir)) mkdir($dir, $settings['folderPermission'], true);
		}
		$this->protectUploads();

		return new \RFM\App($settings);
	}

	private function getSettings($type)
	{
		$config      = config('neonbug.file_manager');
		$type_config = $config['types'][$type];
		$dir         = trim($config['directory'], '/') . '/' . trim($type_config['directory'], '/') . '/';
		$thumbs_dir  = trim($config['directory'], '/') . '/file_manager_thumbs/' . $type . '/';
		$base_path   = request()->getBasePath() . '/';

		$settings = array_merge([ 'folderPermission' => 0755 ], $config['settings'], $type_config['settings'] ?? []);

		if (!isset($settings['MaxSizeUpload']))
		{
			$settings['MaxSizeUpload'] = max(1, (int) floor(UploadedFile::getMaxFilesize() / 1024 / 1024));
		}

		return array_merge($settings, [
			'base_url'          => request()->getSchemeAndHttpHost(),
			'upload_dir'        => $base_path . $dir,
			'thumbs_upload_dir' => $base_path . $thumbs_dir,
			'current_path'      => public_path($dir),
			'thumbs_base_path'  => public_path($thumbs_dir),
			'use_access_keys'   => false
		]);
	}

	// Apache must not run scripts from uploads. Other servers ignore this file, see INSTALL.md in the template
	private function protectUploads()
	{
		$path     = public_path(trim(config('neonbug.file_manager.directory'), '/') . '/.htaccess');
		$contents = file_get_contents(__DIR__ . '/uploads.htaccess');
		if (!is_file($path) || file_get_contents($path) !== $contents) file_put_contents($path, $contents);
	}

	/**
	 * @return array  URLs of the main script and styles
	 */
	public function getAssets()
	{
		$path = public_path(self::ASSETS_DIR . '/manifest.json');
		if (!is_file($path))
		{
			throw new \RuntimeException('File manager is not published. Run: php artisan vendor:publish --tag=public --force');
		}

		foreach (json_decode(file_get_contents($path), true) as $chunk)
		{
			if (empty($chunk['isEntry'])) continue;

			$url = function($file) { return asset(self::ASSETS_DIR . '/' . $file); };
			return [ 'script' => $url($chunk['file']), 'styles' => array_map($url, $chunk['css'] ?? []) ];
		}
		throw new \RuntimeException('File manager has no main script in ' . $path);
	}

}
