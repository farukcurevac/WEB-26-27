<?php

Flight::route('GET /payments', function () {
    Flight::json(Flight::payment_service()->get_all());
})->addMiddleware(new RoleMiddleware([Roles::ADMIN]));

Flight::route('GET /payments/@id:[0-9]+', function ($id) {
    Flight::json(Flight::payment_service()->get_by_id_for_user($id, Flight::get('user')));
});

Flight::route('GET /orders/@id:[0-9]+/payment', function ($id) {
    Flight::json(Flight::payment_service()->get_payment_by_order($id, Flight::get('user')));
});

Flight::route('POST /payments', function () {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::payment_service()->add($data, Flight::get('user')), 201);
});

Flight::route('PUT /payments/@id:[0-9]+', function ($id) {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::payment_service()->update($data, $id));
})->addMiddleware(new RoleMiddleware([Roles::ADMIN]));

Flight::route('DELETE /payments/@id:[0-9]+', function ($id) {
    Flight::payment_service()->delete($id);
    Flight::json(['message' => 'Payment deleted.']);
})->addMiddleware(new RoleMiddleware([Roles::ADMIN]));