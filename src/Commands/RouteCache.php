<?php namespace Neonbug\Common\Commands;

/**
 * Replaces Laravel's route:cache, which is also run by optimize. Routes depend on the current language and on slugs
 * in the database, so they can't be cached. Cached routes would break the whole site, including artisan.
 */
class RouteCache extends \Illuminate\Foundation\Console\RouteCacheCommand {
	
	public function handle()
	{
		$this->callSilent('route:clear');
		
		$this->components->warn('Routes were not cached, because they depend on languages and slugs.');
		
		return 0; // otherwise optimize would report an error
	}
	
}
