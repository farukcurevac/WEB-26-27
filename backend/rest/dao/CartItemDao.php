<?php
require_once __DIR__ . '/BaseDao.php';

class CartItemDao extends BaseDao {
    public function __construct() {
        parent::__construct('cart_items', ['user_id', 'product_id', 'quantity']);
    }

    public function get_cart_by_user($user_id) {
        return $this->query(
            "SELECT ci.*, p.name, p.price, p.image_url 
             FROM cart_items ci 
             JOIN products p ON p.id = ci.product_id 
             WHERE ci.user_id = :user_id", 
            ['user_id' => $user_id]
        );
    }

    public function get_by_user_and_product($user_id, $product_id) {
        $rows = $this->query(
            "SELECT * FROM cart_items WHERE user_id = :user_id AND product_id = :product_id LIMIT 1",
            [
                'user_id' => $user_id,
                'product_id' => $product_id
            ]
        );
        return $rows ? $rows[0] : null;
    }

    public function clear_user_cart($user_id) {
        return $this->execute("DELETE FROM cart_items WHERE user_id = :user_id", ['user_id' => $user_id]);
    }
}