<?php

Flight::route('GET /cart-items', function () {
    $auth_user = Flight::get('user');
    $query = Flight::request()->query;
    $user_id = $query['user_id'] ?? $auth_user['id'];

    if (($auth_user['role'] ?? '') !== 'admin' && (int)$user_id !== (int)$auth_user['id']) {
        Flight::halt(403, json_encode(['error' => 'Nemate dozvolu za pregled tuđe korpe.']));
    }

    Flight::json(Flight::cart_item_service()->get_cart_by_user($user_id));
});

Flight::route('GET /users/@id:[0-9]+/cart', function ($id) {
    $auth_user = Flight::get('user');

    if (($auth_user['role'] ?? '') !== 'admin' && (int)$id !== (int)$auth_user['id']) {
        Flight::halt(403, json_encode(['error' => 'Nemate dozvolu za pregled tuđe korpe.']));
    }

    Flight::json(Flight::cart_item_service()->get_cart_by_user($id));
});

Flight::route('GET /cart-items/@id:[0-9]+', function ($id) {
    Flight::json(Flight::cart_item_service()->get_by_id($id));
});

Flight::route('POST /cart-items', function () {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::cart_item_service()->add($data), 201);
});

Flight::route('PUT /cart-items/@id:[0-9]+', function ($id) {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::cart_item_service()->update($data, $id));
});

Flight::route('DELETE /cart-items/@id:[0-9]+', function ($id) {
    Flight::cart_item_service()->delete($id);
    Flight::json(['message' => 'Cart item deleted.']);
});