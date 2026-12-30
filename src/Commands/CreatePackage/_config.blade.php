use Illuminate\Support\Str;

return [
	
	'model' => '\{{ $namespace }}\{{ $package_name }}\Models\{{ $model_name }}', 
	'supports_preview' => true, 
	
	/*
	|--------------------------------------------------------------------------
	| Slug routes at root
	|--------------------------------------------------------------------------
	|
	| Set this to TRUE, if you want routes with slugs to be accessible from 
	| root as well.
	|
	| Example: an item with slug 'abc' is accessible by route /en/content/abc
	| if slug_routes_at_root is set to TRUE, then it is also accessible by 
	| route /en/abc.
	|
	| Warning: setting this to TRUE will cause named routes 
	| (e.g. text::slug::abc) to route to root slugs (e.g. /en/abc), instead 
	| of the default ones (e.g. /en/content/abc).
	| Default routes are then accessible using alternative name, where slug 
	| is replaced by slug-default (e.g. text::slug-default::abc).
	|
	*/
	
	'slug_routes_at_root' => false, 
	
	/*
	|--------------------------------------------------------------------------
	| Admin list
	|--------------------------------------------------------------------------
	|
	| Newest items are shown first, 25 per page. To change that, add:
	|
	| 'page_size'    => 50,
	| 'default_sort' => [ 'title' => 'asc' ],
	|
	| Set default_sort to FALSE to keep the order of items returned from the
	| repository.
	|
	| Columns are as wide as their contents need. To set a fixed width, add
	| column_width (in pixels, including padding) to a field, e.g.:
	|
	| 'ord' => [ 'type' => 'text', 'column_width' => 120 ],
	|
	*/

	'list' => [
		'fields' => [
			'{{ 'id_' . str_replace('\\', '', Str::snake($model_name)) }}' => [
				'type' => 'text', 
			], 
			'title' => [
				'type' => 'text', 
			], 
			'slug' => [
				'type'      => 'text', 
				'important' => false, 
			], 
			'updated_at' => [
				'type'      => 'date', 
				'important' => false, 
			], 
		]
	], 
	
	'add' => [
		'language_dependent_fields' => [
			[
				'name'     => 'title', 
				'type'     => 'single_line_text', 
				'value'    => '', 
				'required' => true, 
				'nullable' => false, 
			], 
			[
				'name'          => 'slug', 
				'type'          => 'slug', 
				'value'         => '', 
				'generate_from' => 'title', 
			], 
			[
				'name'  => 'meta_description', 
				'type'  => 'meta_description', 
				'value' => '', 
				'nullable' => false, 
			], 
		], 
		'language_independent_fields' => [
		]
	], 
	
	'edit' => [
		'language_dependent_fields' => [
			[
				'name'     => 'title', 
				'type'     => 'single_line_text', 
				'value'    => '', 
				'required' => true, 
				'nullable' => false, 
			], 
			[
				'name'          => 'slug', 
				'type'          => 'slug', 
				'value'         => '', 
				'generate_from' => 'title', 
			], 
			[
				'name'  => 'meta_description', 
				'type'  => 'meta_description', 
				'value' => '', 
				'nullable' => false, 
			], 
		], 
		'language_independent_fields' => [
		]
	]
	
];
