<?php namespace Neonbug\Common\Http\Controllers;

use App;
use Config;

class AdminController extends Controller {

	const PACKAGE_NAME = 'common';
	
	/**
	 * Create a new controller instance.
	 *
	 * @return void
	 */
	public function __construct()
	{
	}

	public function index()
	{
		$property_id = Config::get('neonbug.common.analytics.property_id');
		$analytics_supported = ($property_id != null && $property_id != '');
		
		return App::make('\Neonbug\Common\Helpers\CommonHelper')
			->loadView(static::PACKAGE_NAME . '_admin', 'index', [
				'analytics_supported' => $analytics_supported
			]);
	}
	
	public function getAnalyticsData()
	{
		$property_id = Config::get('neonbug.common.analytics.property_id');
		$key_file    = Config::get('neonbug.common.analytics.key_file');
		
		$google_analytics_repo = new \Neonbug\Common\Repositories\GoogleAnalyticsRepository($key_file);
		$rows = $google_analytics_repo->getDailyForLastThirtyDays($property_id);
		
		return [ 
			'total_sessions' => array_reduce($rows, function($c, $item) { return $c + $item['sessions']; }, 0), 
			'total_views'    => array_reduce($rows, function($c, $item) { return $c + $item['views']; }, 0), 
			'highest_value'  => array_reduce($rows, function($c, $item) { 
				return max($c, $item['sessions'], $item['views']);
			}, 0), 
			'data'           => $rows
		];
	}

}
