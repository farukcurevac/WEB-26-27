<?php

Flight::route('GET /orders', function () {
    $query = Flight::request()->query;
    $user_id = $query['user_id'] ?? null;
    Flight::json(Flight::order_service()->get_for_user(Flight::get('user'), $user_id));
});

Flight::route('GET /users/@id:[0-9]+/orders', function ($id) {
    Flight::json(Flight::order_service()->get_orders_by_user($id, Flight::get('user')));
});

Flight::route('GET /orders/@id:[0-9]+', function ($id) {
    Flight::json(Flight::order_service()->get_by_id_for_user($id, Flight::get('user')));
});

Flight::route('POST /orders', function () {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::order_service()->add($data, Flight::get('user')), 201);
});

Flight::route('POST /orders/checkout', function () {
    $data = Flight::request()->data->getData();
    $user_id = $data['user_id'] ?? null;
    $shipping_address = $data['shipping_address'] ?? null;
    Flight::json(Flight::order_service()->checkout_from_cart($user_id, $shipping_address, Flight::get('user')), 201);
});

Flight::route('PUT /orders/@id:[0-9]+', function ($id) {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::order_service()->update($data, $id));
})->addMiddleware(new RoleMiddleware([Roles::ADMIN]));

Flight::route('DELETE /orders/@id:[0-9]+', function ($id) {
    Flight::order_service()->delete($id);
    Flight::json(['message' => 'Order deleted.']);
})->addMiddleware(new RoleMiddleware([Roles::ADMIN]));