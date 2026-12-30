<?php namespace Neonbug\Common\Http\Middleware;

use Closure;

class Online {

	/**
	 * Handle an incoming request.
	 *
	 * @param  \Illuminate\Http\Request  $request
	 * @param  \Closure  $next
	 * @return mixed
	 */
	public function handle($request, Closure $next)
	{
		if (config('neonbug.common.online', true) === false)
		{
			return response()->make(view()->first([ 'offline', 'common::offline' ]), 503);
		}
		
		return $next($request);
	}

}
