<?php

/** Not part of KCFinder. Only lets in users who are logged in to the Meexo
  * admin area; access is denied if that can't be checked.
  *
  * KCFinder runs outside of Laravel, so ask the site by sending an internal
  * request to a route that requires an admin login (see ServiceProvider in
  * meexo-common).
  */

namespace kcfinder;

function isLoggedInToAdmin() {

    // Find the site. SCRIPT_FILENAME also works if public/vendor/common is a symlink.
    $base = null;
    foreach (array(dirname($_SERVER['SCRIPT_FILENAME']), __DIR__) as $dir)
        for (; ($base === null) && ($dir !== dirname($dir)); $dir = dirname($dir))
            if (is_file("$dir/bootstrap/app.php") && is_file("$dir/vendor/autoload.php"))
                $base = $dir;
    if ($base === null)
        return false;

    // Laravel changes these, but KCFinder relies on original values
    $cwd = getcwd();
    $timezone = date_default_timezone_get();
    $errorReporting = error_reporting();
    $displayErrors = ini_get('display_errors');

    require_once "$base/vendor/autoload.php";
    $app = require "$base/bootstrap/app.php";

    // Current request without its contents. It's marked as AJAX, so that
    // Laravel doesn't remember it as the previous page.
    $server = array_diff_key($_SERVER, array_flip(array(
        'CONTENT_TYPE', 'CONTENT_LENGTH', 'HTTP_CONTENT_TYPE', 'HTTP_CONTENT_LENGTH', 'PATH_INFO', 'ORIG_PATH_INFO'
    )));
    $request = \Illuminate\Http\Request::create("/admin/file-browser", "GET", array(), $_COOKIE, array(), array(
        'SCRIPT_NAME' => "/index.php",
        'SCRIPT_FILENAME' => "$base/public/index.php",
        'PHP_SELF' => "/index.php",
        'HTTP_X_REQUESTED_WITH' => "XMLHttpRequest"
    ) + $server);
    $response = $app->make('Illuminate\Contracts\Http\Kernel')->handle($request);

    set_error_handler(null);
    set_exception_handler(null);
    ini_set('display_errors', $displayErrors);
    error_reporting($errorReporting);
    date_default_timezone_set($timezone);
    chdir($cwd);

    if (($response->getStatusCode() !== 200) || ($response->getContent() !== "file-browser-allowed"))
        return false;

    // Keep the admin session alive
    foreach ($response->headers->getCookies() as $cookie)
        header("Set-Cookie: $cookie", false);

    return true;
}

if (!isLoggedInToAdmin()) {
    http_response_code(403);
    header("Content-Type: text/plain; charset=utf-8");
    die("Please log in to the admin area to use the file browser.");
}

?>
