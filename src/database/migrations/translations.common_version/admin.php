<?php
$p = 'common::admin.versions.';
return [
	$p . 'tab-title'       => [ 'en' => 'Versions', 'sl' => 'Različice' ],
	$p . 'version'         => [ 'en' => 'Version', 'sl' => 'Različica' ],
	$p . 'saved'           => [ 'en' => 'Saved', 'sl' => 'Shranjeno' ],
	$p . 'author'          => [ 'en' => 'Saved by', 'sl' => 'Shranil(a)' ],
	$p . 'live'            => [ 'en' => 'Live', 'sl' => 'Na strani' ],
	$p . 'opened'          => [ 'en' => 'Opened', 'sl' => 'Odprta' ],
	$p . 'open'            => [ 'en' => 'Open', 'sl' => 'Odpri' ],
	$p . 'make-live'       => [ 'en' => 'Make live', 'sl' => 'Prikaži na strani' ],
	$p . 'save-draft'      => [ 'en' => 'Save as draft', 'sl' => 'Shrani kot osnutek' ],
	$p . 'draft-label'     => [ 'en' => 'Draft', 'sl' => 'Osnutek' ],
	$p . 'newer-label'     => [ 'en' => 'Newer draft', 'sl' => 'Novejši osnutek' ],
	$p . 'notice-not-live' => [
		'en' => 'You\'re editing version :version, which isn\'t live. Visitors see version :live.',
		'sl' => 'Urejate različico :version, ki ni prikazana na strani. Obiskovalci vidijo različico :live.'
	],
	$p . 'notice-never-live' => [
		'en' => 'You\'re editing a draft. This item isn\'t live yet, so visitors can\'t see it.',
		'sl' => 'Urejate osnutek. Ta vsebina še ni prikazana na strani, zato je obiskovalci ne vidijo.'
	],
	$p . 'open-live'           => [ 'en' => 'Open live version', 'sl' => 'Odpri različico na strani' ],
	$p . 'messages.draft-saved' => [ 'en' => 'Draft saved', 'sl' => 'Osnutek je shranjen' ],
	$p . 'messages.made-live'   => [ 'en' => 'Version :version is now live', 'sl' => 'Različica :version je zdaj prikazana na strani' ],
	$p . 'errors.slug-saved-as-draft' => [
		'en' => 'Another item already uses this URL (:slug), so your changes aren\'t live. They\'re saved as a draft.',
		'sl' => 'Ta URL (:slug) že uporablja druga vsebina, zato spremembe niso prikazane na strani. Shranjene so kot osnutek.'
	],
	$p . 'errors.slug-not-live' => [
		'en' => 'This version can\'t go live, because another item already uses its URL (:slug).',
		'sl' => 'Te različice ni mogoče prikazati na strani, ker njen URL (:slug) že uporablja druga vsebina.'
	],
];
