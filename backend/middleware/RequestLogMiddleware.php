<?php
require_once __DIR__ . '/../utils/Logger.php';

class RequestLogMiddleware
{
    public function before()
    {
        $start = microtime(true);
        $method = $_SERVER['REQUEST_METHOD'] ?? 'CLI';
        $uri = $_SERVER['REQUEST_URI'] ?? '';

        register_shutdown_function(function () use ($start, $method, $uri) {
            $duration = (int) round((microtime(true) - $start) * 1000);
            $status = http_response_code() ?: 200;
            $user = Flight::get('user');
            $userPart = $user ? " user={$user['id']} role={$user['role']}" : " guest";

            Logger::info("{$method} {$uri} {$status}{$userPart} {$duration}ms");
        });
    }
}