@extends('common::admin')

@php
	$has_edit   = ($edit_route != null && Route::has($edit_route));
	$has_delete = ($delete_route != null && Route::has($delete_route));
	$has_order  = Route::has($package_name . '::admin::save-item-order');

	$table_trans = [ 'content_link' => trans('common::admin.list.content-link') ];
	foreach ([ 'no-items', 'range', 'previous', 'next', 'page', 'order-disabled', 'order-failed' ] as $key)
	{
		$table_trans[str_replace('-', '_', $key)] = trans('common::admin.list.table.' . $key);
	}

	$filter_label = trans('common::admin.list.table.filter');
@endphp

@section('head')
	<script src="{{ cached_asset('vendor/common/admin_assets/js/app/list.js') }}"></script>
	<script type="text/javascript">
	var trans = {
		errors: {
			slug_empty: {!! json_encode(trans('common::admin.add.errors.slug-empty')) !!},
			slug_already_exists: {!! json_encode(trans('common::admin.add.errors.slug-already-exists')) !!}
		},
		messages: {
			deleted: {!! json_encode(trans('common::admin.add.messages.deleted')) !!},
			delete_failed: {!! json_encode(trans('common::admin.list.table.delete-failed')) !!}
		},
		table: {!! json_encode($table_trans, JSON_HEX_TAG) !!}
	};
	var config = {
		edit_route: {!! json_encode($has_edit ? route($edit_route, [ 'ITEM_ID' ]) : null) !!},
		delete_route: {!! json_encode($has_delete ? route($delete_route) : null) !!},
		save_order_route: {!! json_encode($has_order ? route($package_name . '::admin::save-item-order') : null) !!},
		table: {!! json_encode($table, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE) !!}
	};

	list.init(trans, config);
	</script>

	<?php
	$unique_types = [];

	foreach ($fields as $field_name=>$field) {
		$type = (stripos($field['type'], '::') !== false ? $field['type'] :
			'common_admin::list_fields.' . $field['type']);
		if (!in_array($type, $unique_types)) $unique_types[] = $type;
	}
	?>

	@foreach ($unique_types as $type)
		@if (view()->exists($type . '--head'))
			@include($type . '--head', [
				'package_name' => $package_name,
				'route_prefix' => $route_prefix,
			])
		@endif
	@endforeach
@stop

@section('content')
	@if (Route::has($add_route))
		<a href="{{ route($add_route) }}" class="ui large label grey">
			<i class="plus icon"></i> {{ trans('common::admin.list.add-action') }}
		</a>
	@endif

	@foreach (($top_routes ?? []) as $top_route)
		<a href="{{ $top_route['route'] }}" class="ui large label grey">
			<i class="{{ $top_route['icon'] }}"></i> {{ $top_route['title'] }}
		</a>
	@endforeach

	{{-- rows, pages and states of controls are drawn by list.js --}}
	<div class="items-list">
		<div class="list-toolbar">
			<div class="ui icon input list-search">
				<input type="search" placeholder="{{ trans('common::admin.list.table.search') }}"
					aria-label="{{ trans('common::admin.list.table.search') }}" />
				<i class="search icon"></i>
			</div>
			<button type="button" class="ui basic button list-clear" style="display: none;">
				<i class="remove icon"></i>
				{{ trans('common::admin.list.table.' . ($table['manual_order'] ? 'clear-all' : 'clear')) }}
			</button>
		</div>

		<table class="ui striped padded table unstackable items-table">
			<thead>
				<tr>
					@if ($has_edit)
						<th>{{ trans('common::admin.list.edit-action') }}</th>
					@endif
					@if ($has_delete)
						<th>{{ trans('common::admin.list.delete-action') }}</th>
					@endif
					@foreach ($table['columns'] as $i=>$column)
						<th class="{{ $column['important'] ? '' : 'desktop-only' }}" data-column="{{ $i }}">
							@if (in_array($column['type'], [ 'image', 'content-link' ]))
								{{ $column['title'] }}
							@else
								<button type="button" class="list-sort">{{ $column['title'] }} <i class="sort icon"></i></button>
							@endif
						</th>
					@endforeach
					@if ($has_order)
						<th>{{ trans('common::admin.list.field-title.ord') }}</th>
					@endif
				</tr>
				<tr class="list-filters desktop-only">
					@if ($has_edit)
						<th></th>
					@endif
					@if ($has_delete)
						<th></th>
					@endif
					@foreach ($table['columns'] as $i=>$column)
						<th>
							@if ($column['type'] == 'boolean')
								<select data-column="{{ $i }}" aria-label="{{ $filter_label }}: {{ $column['title'] }}">
									<option value="">{{ trans('common::admin.list.table.all') }}</option>
									<option value="1">{{ trans('common::admin.list.table.yes') }}</option>
									<option value="0">{{ trans('common::admin.list.table.no') }}</option>
								</select>
							@elseif ($column['type'] == 'date')
								@foreach ([ 'from', 'to' ] as $date)
									<label>
										<span>{{ trans('common::admin.list.table.' . $date) }}</span>
										<input type="date" data-column="{{ $i }}" data-date="{{ $date }}"
											aria-label="{{ $filter_label }}: {{ $column['title'] }}, {{ trans('common::admin.list.table.' . $date) }}" />
									</label>
								@endforeach
							@elseif (!in_array($column['type'], [ 'image', 'content-link' ]))
								<input type="text" data-column="{{ $i }}" aria-label="{{ $filter_label }}: {{ $column['title'] }}" />
							@endif
						</th>
					@endforeach
					@if ($has_order)
						<th></th>
					@endif
				</tr>
			</thead>
			<tbody></tbody>
		</table>

		<div class="list-footer">
			<div class="list-range" aria-live="polite"></div>
			<div class="ui pagination menu list-pages" style="display: none;"></div>
			<label class="list-page-size">
				{{ trans('common::admin.list.table.rows-per-page') }}
				<select>
					@foreach ($table['page_sizes'] as $size)
						<option value="{{ $size }}">{{ $size }}</option>
					@endforeach
					@if ($table['manual_order'] || $table['page_size'] == 0)
						<option value="0">{{ trans('common::admin.list.table.all') }}</option>
					@endif
				</select>
			</label>
		</div>
	</div>

	<div class="ui small modal delete-item-modal">
		<div class="content">
			{{ trans('common::admin.list.delete-confirmation-message') }}
		</div>
		<div class="actions">
			<div class="ui black deny button">
				{{ trans('common::admin.list.delete-confirmation-deny') }}
			</div>
			<div class="ui ok right labeled icon button red">
				{{ trans('common::admin.list.delete-confirmation-confirm') }}
				<i class="checkmark icon"></i>
			</div>
		</div>
	</div>
@stop
