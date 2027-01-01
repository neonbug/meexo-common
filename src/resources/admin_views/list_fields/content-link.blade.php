{{-- lists are usually drawn by list_table.js, so it has to be changed as well --}}
@php
	$links = App::make('\Neonbug\Common\Helpers\ContentLinkHelper')->getLinks($item, $route_prefix);
@endphp
@if (sizeof($links) > 1)
	<span class="content-links">
		@foreach ($links as $locale=>$url)
			@if ($url == '')
				<span>{{ $locale }}</span>
			@else
				<a href="{{ $url }}">{{ $locale }}</a>
			@endif
		@endforeach
	</span>
@elseif (implode('', $links) == '')
	<span>/</span>
@else
	<a href="{{ reset($links) }}">{{ trans('common::admin.list.content-link') }}</a>
@endif
