<?php namespace Neonbug\Common\Repositories;

use Google\Auth\Credentials\ServiceAccountCredentials;
use Google\Auth\HttpHandler\HttpHandlerFactory;
use GuzzleHttp\Client;
use GuzzleHttp\ClientInterface;

class GoogleAnalyticsRepository {

	const SCOPE   = 'https://www.googleapis.com/auth/analytics.readonly';
	const API_URL = 'https://analyticsdata.googleapis.com/v1beta/';

	protected $key_file_location;
	protected $http_client;

	function __construct($key_file_location, ?ClientInterface $http_client = null)
	{
		$this->key_file_location = $key_file_location;
		$this->http_client       = $http_client ?: new Client([ 'timeout' => 30 ]);
	}

	protected function getAccessToken()
	{
		$credentials = new ServiceAccountCredentials(self::SCOPE, $this->key_file_location);
		$token = $credentials->fetchAuthToken(HttpHandlerFactory::build($this->http_client));

		return $token['access_token'];
	}

	protected function runReport($property_id, array $report)
	{
		$response = $this->http_client->request(
			'POST',
			self::API_URL . 'properties/' . rawurlencode($property_id) . ':runReport',
			[
				'headers' => [ 'Authorization' => 'Bearer ' . $this->getAccessToken() ],
				'json'    => $report
			]
		);

		return json_decode((string)$response->getBody(), true);
	}

	public function getDailyForLastThirtyDays($property_id)
	{
		// Google leaves out days without visits, so start with zeros for all days
		$items = [];
		for ($i = 30; $i >= 1; $i--)
		{
			$date = date('Ymd', strtotime('-' . $i . ' days'));
			$items[$date] = [ 'date' => $date, 'sessions' => 0, 'views' => 0 ];
		}

		$report = $this->runReport($property_id, [
			'dateRanges' => [ [
				'startDate' => date('Y-m-d', strtotime('-30 days')),
				'endDate'   => date('Y-m-d', strtotime('-1 day'))
			] ],
			'dimensions' => [ [ 'name' => 'date' ] ],
			'metrics'    => [ [ 'name' => 'sessions' ], [ 'name' => 'screenPageViews' ] ]
		]);

		$rows = isset($report['rows']) ? $report['rows'] : [];
		foreach ($rows as $row)
		{
			$date = $row['dimensionValues'][0]['value'];
			if (!isset($items[$date])) continue;

			$items[$date]['sessions'] = intval($row['metricValues'][0]['value']);
			$items[$date]['views']    = intval($row['metricValues'][1]['value']);
		}

		return array_values($items);
	}

}
