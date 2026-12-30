<?php namespace Neonbug\Common\Http\Controllers\Auth;

use Neonbug\Common\Http\Controllers\Controller;
use Illuminate\Contracts\Auth\Guard;

use App;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class AuthController extends Controller {

	const PACKAGE_NAME = 'common';

	// failed logins with the same username and IP address
	const MAX_ATTEMPTS  = 5;
	const DECAY_SECONDS = 60;
	
	/*
	|--------------------------------------------------------------------------
	| Registration & Login Controller
	|--------------------------------------------------------------------------
	|
	| This controller handles the registration of new users, as well as the
	| authentication of existing users. By default, this controller uses
	| a simple trait to add these behaviors. Why don't you explore it?
	|
	*/

	/**
	 * The Guard implementation.
	 *
	 * @var \Illuminate\Contracts\Auth\Guard
	 */
	protected $auth;

	/**
	 * Create a new authentication controller instance.
	 *
	 * @param  \Illuminate\Contracts\Auth\Guard  $auth
	 * @return void
	 */
	public function __construct(Guard $auth)
	{
		$this->auth = $auth;
	}

	/**
	 * Show the application login form.
	 *
	 * @return \Illuminate\Http\Response
	 */
	public function getLogin()
	{
		return App::make('\Neonbug\Common\Helpers\CommonHelper')
			->loadView(static::PACKAGE_NAME, 'auth.login', []);
	}

	/**
	 * Handle a login request to the application.
	 * 
	 * @param  \Illuminate\Http\Request  $request
	 * @return \Illuminate\Http\Response
	 */
	public function postLogin(\Illuminate\Http\Request $request)
	{
		$this->validate($request, [
			'username' => 'required|string', 'password' => 'required|string',
		], [ 
			'required' => trans('common::admin.validation.required')
		]);
		
		$return_url = $request->input('return_url');
		if (!$this->isLocalUrl($request, $return_url)) $return_url = null;

		$credentials = $request->only('username', 'password');
		
		$throttle_key = 'admin-login|' . Str::transliterate(Str::lower($credentials['username'])) . '|' . $request->ip();
		if (RateLimiter::tooManyAttempts($throttle_key, static::MAX_ATTEMPTS))
		{
			return $this->loginFailed($request, $return_url, 'Too many login attempts. Please try again in ' .
				RateLimiter::availableIn($throttle_key) . ' seconds.', 429);
		}
		RateLimiter::hit($throttle_key, static::DECAY_SECONDS); // before checking the password, because of concurrent requests

		if ($this->auth->attempt($credentials, $request->has('remember')))
		{
			RateLimiter::clear($throttle_key);

			if ($request->ajax())
			{
				return [ 'success' => true, 'token' => csrf_token() ];
			}
			
			return ($return_url != null ? redirect($return_url) : redirect()->route('admin-home'));
		}
		
		return $this->loginFailed($request, $return_url, 'Wrong username or password', 422);
	}

	protected function loginFailed($request, $return_url, $message, $status)
	{
		if ($request->ajax() || $request->wantsJson())
		{
			throw new \Illuminate\Http\Exceptions\HttpResponseException(
				new \Illuminate\Http\JsonResponse([ 'username' => $message ], $status)
			);
		}
		
		return redirect(route('admin-login') . '?return_url=' . urlencode((string) $return_url))
			->withInput($request->only('username', 'remember'))
			->withErrors([
				'username' => $message,
			]);
	}

	/**
	 * Only allow returning to this site, since anyone can make a link to the login page.
	 */
	protected function isLocalUrl($request, $url)
	{
		// browsers ignore control characters and treat backslashes as slashes
		if (!is_string($url) || $url == '' || preg_match('/[\x00-\x20\\\\]/', $url) === 1) return false;

		if ($url[0] == '/') return !str_starts_with($url, '//');

		$root = $request->getSchemeAndHttpHost();
		return $url === $root || str_starts_with($url, $root . '/') || str_starts_with($url, $root . '?');
	}

	/**
	 * Log the user out of the application.
	 *
	 * @return \Illuminate\Http\Response
	 */
	public function getLogout()
	{
		$this->auth->logout();
		
		return redirect()->route('admin-login');
	}

}
