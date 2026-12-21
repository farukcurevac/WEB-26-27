<?php

Flight::route('POST /auth/register', function () {
    $data = Flight::request()->data->getData();
    $result = Flight::auth_service()->register($data);
    Flight::json($result, 201);
});

Flight::route('POST /auth/login', function () {
    $data = Flight::request()->data->getData();
    $result = Flight::auth_service()->login($data);
    Flight::json($result);
});

Flight::route('GET /auth/me', function () {
    $current_user = Flight::get('user');
    Flight::json(Flight::auth_service()->get_me($current_user['id']));
})->addMiddleware(new AuthMiddleware());

Flight::route('PUT /auth/me', function () {
    $current_user = Flight::get('user');
    $data = Flight::request()->data->getData();
    Flight::json(Flight::auth_service()->update_me($current_user['id'], $data));
})->addMiddleware(new AuthMiddleware());