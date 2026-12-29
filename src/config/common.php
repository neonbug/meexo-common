<?php

return [
	
	/*
	|--------------------------------------------------------------------------
	| Offline Switch
	|--------------------------------------------------------------------------
	|
	| Set APP_ONLINE=false in .env to hide the public part of the site. Admin
	| area stays accessible. If you cache the config, run config:cache again
	| after changing it.
	|
	| To change the page visitors see, create resources/views/offline.blade.php
	|
	*/
	
	'online' => env('APP_ONLINE', true), 
	
	/*
	|--------------------------------------------------------------------------
	| Languages Configuration
	|--------------------------------------------------------------------------
	|
	| Set all supported languages here (admin and front end).
	| 
	| It's important to do so before migrating packages, or you will have to 
	| run insert_*_translations migrations again manually.
	|
	*/
	
	'languages' => [
		'en' => 'English'
	], 
	
	/*
	|--------------------------------------------------------------------------
	| Analytics Configuration
	|--------------------------------------------------------------------------
	|
	| Google Analytics 4.
	|
	| Measurement Id is used for counting visits. You can find it in Google
	| Analytics under Admin > Data streams. It looks like this: G-AB12CD34EF
	|
	| Property Id and key file are used for showing visits on the dashboard.
	|
	| Property Id is a number, which you can find in Google Analytics under
	| Admin > Property details.
	|
	| Key file is a JSON key of a service account:
	| - in Google Cloud Console, enable Google Analytics Data API
	| - add a service account (it doesn't need any permissions)
	| - add a JSON key to it and save the file to resources/assets
	| - in Google Analytics, add the service account's email address to your
	|   property under Admin > Property access management, with role Viewer
	|
	*/
	
	'analytics' => [
		'measurement_id' => env('GOOGLE_ANALYTICS_MEASUREMENT_ID', ''), 
		'property_id'    => env('GOOGLE_ANALYTICS_PROPERTY_ID', ''), 
		'key_file'       => __DIR__ . '/../../resources/assets/' . env('GOOGLE_ANALYTICS_KEY_FILE_NAME', '')
	], 
	
];
