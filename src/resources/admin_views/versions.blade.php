<div class="ui segment versions-panel">
	<h4 class="ui header">{{ trans('common::admin.versions.tab-title') }}</h4>
	@foreach ($versions['all'] as $version)
		<div class="version">
			<div>
				<strong>{{ $version->version }}</strong>
				@if ($version->is_live)
					<span class="ui green label">{{ trans('common::admin.versions.live') }}</span>
				@elseif ($version->is_draft)
					<span class="ui label">{{ trans('common::admin.versions.draft-label') }}</span>
				@endif
				@if ($version->version == $versions['opened']->version)
					<span class="ui blue label">{{ trans('common::admin.versions.opened') }}</span>
				@endif
			</div>
			<div class="version-info">
				@if ($version->updated_at !== null)
					<span title="{{ trans('common::admin.versions.saved') }}">{{ $formatter->formatShortDate($version->updated_at->getTimestamp()) }} {{ $version->updated_at->format('H:i') }}</span>
				@endif
				<span title="{{ trans('common::admin.versions.author') }}">{{ $versions['authors'][$version->version_id_user] ?? '' }}</span>
			</div>
			<div class="version-buttons">
				<a href="{{ route($prefix . '::admin::edit', [ $id_item, 'version' => $version->version ]) }}" class="ui mini button">
					{{ trans('common::admin.versions.open') }}
				</a>
				@if ($supports_preview && Route::has($prefix . '::admin::preview-version'))
					<a href="{{ route($prefix . '::admin::preview-version', [ $id_item, $version->version ]) }}" target="_blank"
						class="ui mini button">{{ trans('common::admin.add.preview-button') }}</a>
				@endif
				@if (Route::has($prefix . '::admin::make-live'))
					<form method="POST" action="{{ route($prefix . '::admin::make-live') }}">
						<input type="hidden" name="_token" value="{{ csrf_token() }}" />
						<input type="hidden" name="id" value="{{ $id_item }}" />
						<input type="hidden" name="version" value="{{ $version->version }}" />
						<button type="submit" class="ui mini button" @disabled($version->is_live)>
							{{ trans('common::admin.versions.make-live') }}
						</button>
					</form>
				@endif
			</div>
		</div>
	@endforeach
</div>
