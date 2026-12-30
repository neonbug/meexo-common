<?php namespace Neonbug\Common\Http\Controllers;

use Illuminate\Http\Request;
use Neonbug\Common\FileManager\FileManager;

/**
 * Runs File & Image Manager (see lib/fileimagemanager), which has no login or routes of its own.
 */
class FileManagerController extends Controller {

	private $file_manager;

	public function __construct(FileManager $file_manager)
	{
		$this->file_manager = $file_manager;
	}

	public function browse($type)
	{
		if (!$this->file_manager->hasType($type)) abort(404);

		return response()->view('common_admin::file_manager', $this->file_manager->getAssets());
	}

	public function api(Request $request, $type, $path)
	{
		if (!$this->file_manager->hasType($type)) abort(404);

		$route = (new \RFM\Router())->find($request->method(), '/api/' . $path);
		if ($route === null) return $this->error('Not found', 404);

		// file manager's script reloads the page when it receives this error
		if ($request->isMethod('post') && !$this->isTokenValid(session()->token(), $request->header('X-CSRF-Token')))
		{
			return $this->error('CSRF token invalid or missing', 403);
		}

		return $this->run($request, $type, function($app) use ($request, $route) {
			if ($route['action'] == 'download') return $this->download($app, (string) $request->query('path'));

			$response = $app->make($route['controller'])->{$route['action']}(new \RFM\Http\Request());
			return response()->json($response->getData(), $response->getStatusCode());
		});
	}

	/**
	 * Handles the upload tab in CKEditor's dialogs.
	 */
	public function upload(Request $request, $type)
	{
		if (!$this->file_manager->hasType($type)) abort(404);

		// CKEditor sends the same random value as a cookie and as a field; Laravel drops this cookie, since it isn't encrypted
		if (!$this->isTokenValid($_COOKIE['ckCsrfToken'] ?? null, $request->input('ckCsrfToken')))
		{
			$response = $this->error('Upload failed, please try again', 403);
		}
		else if (!isset($_FILES['upload']))
		{
			$response = $this->error('No files uploaded', 400);
		}
		else
		{
			$response = $this->run($request, $type, function($app) {
				$files = $app->make(\RFM\Service\UploadService::class)->handleUpload('', $_FILES['upload']);
				return response()->json([ 'url' => $app->config()->uploadDir . rawurlencode($files[0]['path']) ]);
			});
		}

		$data = $response->getData(true);
		$args = [ (int) $request->query('CKEditorFuncNum'), $data['url'] ?? '', $data['error'] ?? '' ];

		return response('<script>window.parent.CKEDITOR.tools.callFunction(' .
			implode(', ', array_map(function($arg) { return json_encode($arg, JSON_HEX_TAG); }, $args)) . ');</script>');
	}

	private function run(Request $request, $type, callable $callback)
	{
		$session_key = 'file_manager_' . $type;
		$old_session = session($session_key, []);
		$globals     = [ $_GET, $_POST, $_SESSION ?? null ];

		// file manager reads these directly
		$_GET     = $request->query->all();
		$_POST    = $request->request->all();
		$_SESSION = [ 'RFM' => $old_session + [ 'csrf_token' => session()->token() ] ];

		try
		{
			$response = $callback($this->file_manager->createApp($type));

			$new_session = array_diff_key($_SESSION['RFM'], [ 'csrf_token' => true, 'verify' => true ]);
			if ($new_session != $old_session) session([ $session_key => $new_session ]);

			return $response;
		}
		catch (\RFM\Exception\ForbiddenException | \RFM\Exception\PathTraversalException $e)
		{
			return $this->error($e->getMessage(), 403);
		}
		catch (\RFM\Exception\FileNotFoundException $e)
		{
			return $this->error($e->getMessage(), 404);
		}
		catch (\RFM\Exception\InvalidExtensionException | \RFM\Exception\UploadException $e)
		{
			return $this->error($e->getMessage(), 400);
		}
		catch (\Throwable $e)
		{
			report($e);
			return $this->error('Internal server error', 500);
		}
		finally
		{
			[ $_GET, $_POST, $_SESSION ] = $globals;
			if ($_SESSION === null) unset($_SESSION);
		}
	}

	private function download($app, $path)
	{
		if (!$app->config()->downloadFiles) return $this->error('Downloads disabled', 403);

		$files     = $app->make(\RFM\Service\FileSystemService::class);
		$full_path = $files->getFullPath($path);
		$files->validateFilePath($full_path);
		if (!is_file($full_path)) return $this->error('File not found', 404);

		return response()->download($full_path, null, [ 'X-Content-Type-Options' => 'nosniff' ]);
	}

	private function isTokenValid($expected, $token)
	{
		return is_string($expected) && $expected != '' && is_string($token) && hash_equals($expected, $token);
	}

	private function error($message, $status)
	{
		return response()->json([ 'success' => false, 'error' => $message ], $status);
	}

}
