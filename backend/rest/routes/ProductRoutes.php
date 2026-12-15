<?php

Flight::route('GET /products', function () {
    $brand_id = Flight::request()->query['brand_id'] ?? null;
    $category_id = Flight::request()->query['category_id'] ?? null;

    if (!empty($brand_id) || !empty($category_id)) {
        Flight::json(Flight::product_service()->get_filtered($brand_id, $category_id));
    } else {
        Flight::json(Flight::product_service()->get_all());
    }
});

Flight::route('GET /products/@id:[0-9]+', function ($id) {
    Flight::json(Flight::product_service()->get_by_id($id));
});

Flight::route('POST /products', function () {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::product_service()->add($data), 201);
})->addMiddleware(new AuthMiddleware())->addMiddleware(new RoleMiddleware([Roles::ADMIN]));

Flight::route('PUT /products/@id:[0-9]+', function ($id) {
    $data = Flight::request()->data->getData();
    Flight::json(Flight::product_service()->update($data, $id));
})->addMiddleware(new AuthMiddleware())->addMiddleware(new RoleMiddleware([Roles::ADMIN]));

Flight::route('DELETE /products/@id:[0-9]+', function ($id) {
    Flight::product_service()->delete($id);
    Flight::json(['message' => 'Product deleted.']);
})->addMiddleware(new AuthMiddleware())->addMiddleware(new RoleMiddleware([Roles::ADMIN]));