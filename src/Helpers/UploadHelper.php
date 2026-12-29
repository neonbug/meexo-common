<?php namespace Neonbug\Common\Helpers;

/**
 * Decides which files can be uploaded through admin forms. File types are set in config/neonbug/file_manager.php.
 */
class UploadHelper {

	/**
	 * @param  array  $field  field from the package's config; can have its own allowed_extensions
	 * @return array  lowercase extensions without dots
	 */
	public function getAllowedExtensions(array $field = [])
	{
		if (isset($field['allowed_extensions'])) return array_map('strtolower', $field['allowed_extensions']);

		$is_image = (($field['type'] ?? '') == 'image');
		$config   = config('neonbug.file_manager');
		$settings = array_merge($config['settings'], $config['types'][$is_image ? 'images' : 'files']['settings'] ?? []);

		$extensions = [];
		foreach (($is_image ? [ 'ext_img' ] : [ 'ext_img', 'ext_file', 'ext_video', 'ext_music', 'ext_misc' ]) as $key)
		{
			$extensions = array_merge($extensions, $settings[$key] ?? []);
		}

		return array_values(array_unique(array_map('strtolower', $extensions)));
	}

	public function isAllowed($filename, array $field = [])
	{
		$parts = explode('.', strtolower($this->cleanFilename($filename)));
		if (sizeof($parts) < 2 || $parts[0] == '') return false; // no extension or a hidden file

		if (!in_array(end($parts), $this->getAllowedExtensions($field), true)) return false;

		// some servers also run files like photo.php.jpg
		$blacklist = config('neonbug.file_manager.settings.ext_blacklist') ?? [];
		return sizeof(array_intersect(array_slice($parts, 1), $blacklist)) == 0;
	}

	public function cleanFilename($filename)
	{
		return str_replace([ '..', '/', '\\', ':', '*', '?', '"', '<', '>', '|', "\0" ], '-', (string) $filename);
	}

	/**
	 * @return string  value for the accept attribute of a file input
	 */
	public function getAcceptAttribute(array $field = [])
	{
		return implode(',', array_map(function($extension) { return '.' . $extension; },
			$this->getAllowedExtensions($field)));
	}

}
