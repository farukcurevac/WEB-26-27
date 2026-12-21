<?php
require_once __DIR__ . '/../utils/exceptions.php';
require_once __DIR__ . '/../utils/Logger.php';

class ErrorMiddleware
{
    public function handle($ex)
    {
        $user = Flight::get('user');
        $userInfo = $user ? " user={$user['id']} role={$user['role']}" : "";
        $method = $_SERVER['REQUEST_METHOD'] ?? 'CLI';
        $uri = $_SERVER['REQUEST_URI'] ?? '';

        if ($ex instanceof HttpException) {
            $status = $ex->get_status();
            $message = $ex->getMessage();

            if (in_array($status, [400, 401, 403, 404, 503], true)) {
                Logger::error("{$method} {$uri} {$status}{$userInfo} - {$message}");
            }

            Flight::jsonHalt(['status' => $status, 'error' => $message], $status);
        }

        // Neočekivana serverska greška (500)
        $class = get_class($ex);
        $file = $ex->getFile();
        $line = $ex->getLine();
        Logger::error("{$method} {$uri} 500{$userInfo} - [{$class}] {$ex->getMessage()} in {$file}:{$line}");

        Flight::jsonHalt([
            'status' => 500,
            'error'  => 'Internal server error.'
        ], 500);
    }

    public function not_found()
    {
        $method = $_SERVER['REQUEST_METHOD'] ?? 'CLI';
        $uri = $_SERVER['REQUEST_URI'] ?? '';
        Logger::error("{$method} {$uri} 404 - Route not found");

        Flight::jsonHalt([
            'status' => 404,
            'error'  => 'Endpoint not found.'
        ], 404);
    }
}