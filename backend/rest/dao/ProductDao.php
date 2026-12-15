<?php
require_once __DIR__ . '/BaseDao.php';

class ProductDao extends BaseDao {
    public function __construct() {
        parent::__construct('products', ['brand_id', 'category_id', 'name', 'description', 'price', 'image_url', 'is_active']);
    }

    public function get_products_by_brand($brand_id) {
        return $this->query("SELECT * FROM products WHERE brand_id = :brand_id AND is_active = 1", ['brand_id' => $brand_id]);
    }

    public function get_products_by_category($category_id) {
        return $this->query("SELECT * FROM products WHERE category_id = :category_id AND is_active = 1", ['category_id' => $category_id]);
    }


public function get_filtered($brand_id = null, $category_id = null) {
        $sql = "SELECT * FROM products WHERE is_active = 1";
        $params = [];

        if (!empty($brand_id)) {
            $sql .= " AND brand_id = :brand_id";
            $params['brand_id'] = $brand_id;
        }
        if (!empty($category_id)) {
            $sql .= " AND category_id = :category_id";
            $params['category_id'] = $category_id;
        }

        return $this->query($sql, $params);
    }
    }