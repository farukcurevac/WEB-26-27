<?php
require __DIR__ . '/vendor/autoload.php';

require_once __DIR__ . '/utils/Roles.php';
require_once __DIR__ . '/middleware/AuthMiddleware.php';
require_once __DIR__ . '/middleware/RoleMiddleware.php';
require_once __DIR__ . '/middleware/RequestLogMiddleware.php';
require_once __DIR__ . '/middleware/ErrorMiddleware.php';

require_once __DIR__ . '/rest/services/AuthService.php';
require_once __DIR__ . '/rest/services/BrandService.php';
require_once __DIR__ . '/rest/services/CategoryService.php';
require_once __DIR__ . '/rest/services/ProductService.php';
require_once __DIR__ . '/rest/services/UserService.php';
require_once __DIR__ . '/rest/services/CartItemService.php';
require_once __DIR__ . '/rest/services/OrderService.php';
require_once __DIR__ . '/rest/services/OrderItemService.php';
require_once __DIR__ . '/rest/services/PaymentService.php';
require_once __DIR__ . '/rest/services/CurrencyService.php';

Flight::register('auth_service', 'AuthService');
Flight::register('brand_service', 'BrandService');
Flight::register('category_service', 'CategoryService');
Flight::register('product_service', 'ProductService');
Flight::register('user_service', 'UserService');
Flight::register('cart_item_service', 'CartItemService');
Flight::register('order_service', 'OrderService');
Flight::register('order_item_service', 'OrderItemService');
Flight::register('payment_service', 'PaymentService');
Flight::register('currency_service', 'CurrencyService');

// Globalni middleware: loguje svaki zahtjev i pretvara sve greške u JSON + error.log
$request_logger = new RequestLogMiddleware();
Flight::before('start', function () use ($request_logger) {
    $request_logger->before();
});

$error_handler = new ErrorMiddleware();
Flight::map('error', [$error_handler, 'handle']);
Flight::map('notFound', [$error_handler, 'not_found']);

// Javne rute (bez tokena)
Flight::route('GET /', function () {
    Flight::json([
        'app' => 'KICKS & CO. REST API',
        'status' => 'running'
    ]);
});

require_once __DIR__ . '/rest/routes/AuthRoutes.php';
require_once __DIR__ . '/rest/routes/CurrencyRoutes.php';
require_once __DIR__ . '/rest/routes/BrandRoutes.php';
require_once __DIR__ . '/rest/routes/CategoryRoutes.php';
require_once __DIR__ . '/rest/routes/ProductRoutes.php';

// Zaštićene rute – AuthMiddleware se izvršava prije SVAKOG zahtjeva u ovoj grupi
Flight::group('', function () {
    require_once __DIR__ . '/rest/routes/UserRoutes.php';
    require_once __DIR__ . '/rest/routes/CartItemRoutes.php';
    require_once __DIR__ . '/rest/routes/OrderRoutes.php';
    require_once __DIR__ . '/rest/routes/OrderItemRoutes.php';
    require_once __DIR__ . '/rest/routes/PaymentRoutes.php';
}, [new AuthMiddleware()]);

Flight::start();