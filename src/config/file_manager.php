<?php

$images = [ 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'ico', 'webp' ];

return [

	/*
	|--------------------------------------------------------------------------
	| File Manager Directories
	|--------------------------------------------------------------------------
	|
	| File manager opens when choosing an image or a file in the text editor,
	| which uses types "images" and "files".
	|
	| Each type has its own subdirectory of the main directory in public. It
	| can override any of the settings below.
	|
	*/

	'directory' => 'uploads',

	'types' => [
		'images' => [
			'directory' => 'images',
			'settings'  => [
				'ext_img'   => $images,
				'ext_file'  => [],
				'ext_video' => [],
				'ext_music' => [],
				'ext_misc'  => [],
				'show_filter_buttons' => false
			]
		],
		'files' => [
			'directory' => 'files',
			'settings'  => []
		]
	],

	/*
	|--------------------------------------------------------------------------
	| File Manager Settings
	|--------------------------------------------------------------------------
	|
	| All available settings are described at
	| https://github.com/radekhulan/fileimagemanager/blob/v1.0.31/config/filemanager.php
	|
	| Paths and URLs are set automatically.
	|
	*/

	'settings' => [
		// in MB; null = as much as PHP allows
		'MaxSizeUpload' => null,

		'default_language' => 'en_EN',

		// only files with these extensions can be uploaded; also applies to image and file fields in admin forms, unless a
		// field has its own allowed_extensions (image fields and galleries use extensions of the "images" type above)
		'ext_img'   => array_merge($images, [ 'svg' ]),
		'ext_file'  => [ 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'pps', 'ppsx', 'odt', 'ods', 'odp', 'rtf',
			'txt', 'csv', 'log', 'xml', 'json', 'css', 'epub', 'ics', 'vcf', 'kml', 'gpx', 'psd', 'ai', 'eps', 'dwg', 'dxf' ],
		'ext_video' => [ 'mov', 'mpeg', 'm4v', 'mp4', 'avi', 'mpg', 'wmv', 'flv', 'webm', 'ogv', 'mkv' ],
		'ext_music' => [ 'mp3', 'mpga', 'm4a', 'aac', 'ac3', 'aiff', 'flac', 'mid', 'ogg', 'wav', 'wma' ],
		'ext_misc'  => [ 'zip', 'rar', '7z', 'gz', 'tar' ],

		// these can't appear anywhere in file names (e.g. photo.php.jpg), since some servers run such files as scripts
		'ext_blacklist' => array_merge([ 'php', 'phps', 'pht', 'phtm', 'phtml', 'phar', 'inc', 'cgi', 'fcgi', 'pl', 'py', 'pyc', 
			'pyo', 'pcgi', 'pcgi3', 'pcgi4', 'pcgi5', 'pchi6', 'rb', 'sh', 'asp', 'aspx', 'asa', 'ashx', 'asmx', 'cer', 'jsp', 
			'jspx', 'shtml', 'shtm', 'stm', 'htaccess', 'htpasswd' ], 
			array_map(function($version) { return 'php' . $version; }, range(0, 99))), // e.g. php7, php83

		'extract_files'      => false,
		'edit_text_files'    => false,
		'create_text_files'  => false,
		'preview_text_files' => true,
		'url_upload'         => false,
		'dragdrop_upload'    => false, // only used by TinyMCE
		'googledoc_enabled'  => false
	]

];
