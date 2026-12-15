-- MySQL dump 10.13  Distrib 8.0.19, for Win64 (x86_64)
--
-- Host: localhost    Database: sneakers
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `brands`
--

DROP TABLE IF EXISTS `brands`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brands` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `logo_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `brands`
--

LOCK TABLES `brands` WRITE;
/*!40000 ALTER TABLE `brands` DISABLE KEYS */;
INSERT INTO `brands` VALUES (1,'Nike','https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/nike.svg'),(2,'Adidas','https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/adidas.svg'),(3,'Jordan','https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/jordan.svg'),(4,'New Balance','https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/newbalance.svg'),(5,'Puma','https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/puma.svg');
/*!40000 ALTER TABLE `brands` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cart_items`
--

DROP TABLE IF EXISTS `cart_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart_items`
--

LOCK TABLES `cart_items` WRITE;
/*!40000 ALTER TABLE `cart_items` DISABLE KEYS */;
INSERT INTO `cart_items` VALUES (1,1,1,1,'2026-11-01 23:03:57'),(2,1,2,1,'2026-11-01 23:03:57'),(10,5,18,1,'2026-12-15 14:59:34'),(11,5,20,1,'2026-12-15 15:01:45');
/*!40000 ALTER TABLE `cart_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Lifestyle','Patike za svakodnevnu upotrebu'),(2,'Basketball','Patike za košarku i sport'),(3,'Boots','Zimske čizme i duboka obuća za hladno vrijeme'),(4,'Slides','Papuče i ljetna obuća za svakodnevnu udobnost'),(5,'Running','Lagane patike za trčanje i trening');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `unit_price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,1,1,329.00),(2,1,2,1,389.00),(3,2,39,1,349.00),(4,2,41,1,199.00),(5,2,8,1,99.00),(6,2,30,1,289.00),(7,3,39,1,349.00),(8,4,28,1,119.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` varchar(30) DEFAULT 'pending',
  `shipping_address` text NOT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,1,718.00,'completed','Zmaja od Bosne 8, Sarajevo','2026-11-01 23:03:57'),(2,5,936.00,'pending','SEdrenik 1554','2026-12-15 14:58:44'),(3,5,349.00,'pending','aaaaaaaaaaa','2026-12-15 14:59:17'),(4,6,119.00,'pending','Sedrenik 154','2026-12-15 15:04:30');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `method` varchar(50) NOT NULL,
  `status` varchar(30) DEFAULT 'completed',
  `transaction_reference` varchar(100) DEFAULT NULL,
  `paid_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_id` (`order_id`),
  CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,1,718.00,'credit_card','completed','TXN-987654321','2026-11-01 23:03:57');
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `brand_id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `brand_id` (`brand_id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE CASCADE,
  CONSTRAINT `products_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,1,1,'Nike Air Max Plus OG','Klasične komforne patike',329.00,'https://images.unsplash.com/photo-1542291026-7eec264c27ff',1,'2026-11-01 23:03:57'),(2,3,2,'Air Jordan 1 High OG','Ikonični visoki model za košarku',389.00,'https://images.unsplash.com/photo-1552346154-21d32810aba3',1,'2026-11-01 23:03:57'),(3,1,1,'Nike Air Force 1 \'07','Kultne kožne bijele patike za svaki dan',249.00,'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800',1,'2026-12-14 15:10:55'),(4,1,2,'Nike LeBron XXI','Vrhunske košarkaške patike sa Zoom Air jastučićima',399.00,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',1,'2026-12-14 15:10:55'),(5,1,2,'Nike KD 16','Lagane patike za eksplozivnu igru na parketu',349.00,'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800',1,'2026-12-14 15:10:55'),(6,1,3,'Nike Lunar Force 1 Duckboot','Vodootporne zimske čizme za snijeg i kišu',369.00,'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800',1,'2026-12-14 15:10:55'),(7,1,3,'Nike Manoa Leather Boot','Izdržljive kožne čizme za hladne zimske dane',259.00,'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800',1,'2026-12-14 15:10:55'),(8,1,4,'Nike Calm Slide','Minimalističke pjenaste papuče vrhunske udobnosti',99.00,'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800',1,'2026-12-14 15:10:55'),(9,1,4,'Nike Victori One Slide','Klasične sportske papuče za bazen i ljeto',79.00,'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800',1,'2026-12-14 15:10:55'),(10,1,5,'Nike Air Zoom Pegasus 40','Pouzdane patike za svakodnevno trčanje',279.00,'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',1,'2026-12-14 15:10:55'),(11,1,5,'Nike Vaporfly 3','Takmičarske patike sa karbonskom pločom',489.00,'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',1,'2026-12-14 15:10:55'),(12,2,1,'Adidas Samba OG','Bezvremenski retro klasik od glatke kože i brušene kože',239.00,'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800',1,'2026-12-14 15:10:55'),(13,2,1,'Adidas Campus 00s','Skate-inspirisan model sa debelim pertlama i jezikom',229.00,'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800',1,'2026-12-14 15:10:55'),(14,2,2,'Adidas Harden Vol. 8','Futuristički dizajn i maksimalna stabilnost pod košem',359.00,'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800',1,'2026-12-14 15:10:55'),(15,2,2,'Adidas AE 1 Anthony Edwards','Moderne košarkaške patike sa Boost i Lightstrike đonom',319.00,'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800',1,'2026-12-14 15:10:55'),(16,2,3,'Adidas Terrex Snowpitch Cold.Rdy','Tople zimske čizme sa Traxion đonom protiv klizanja',299.00,'https://images.unsplash.com/photo-1542838686-37da4a9fd1b3?w=800',1,'2026-12-14 15:10:55'),(17,2,3,'Adidas Terrex Free Hiker 2 GTX','Gore-Tex duboke čizme za zimske uslove i planinu',389.00,'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',1,'2026-12-14 15:10:55'),(18,2,4,'Adidas Adilette 22','Moderne 3D-inspirisane papuče od bio-EVA materijala',109.00,'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800',1,'2026-12-14 15:10:55'),(19,2,4,'Adidas Adilette Aqua','Lagane i brzosušeće papuče sa prepoznatljive tri pruge',69.00,'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800',1,'2026-12-14 15:10:55'),(20,2,5,'Adidas Ultraboost Light','Najlakši Ultraboost ikad sa nevjerovatnim povratom energije',349.00,'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800',1,'2026-12-14 15:10:55'),(21,2,5,'Adidas Adizero Boston 12','Brze trening patike za polumaraton i maraton',319.00,'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',1,'2026-12-14 15:10:55'),(22,3,1,'Air Jordan 1 Low SE','Niska verzija legendarne siluete u premium bojama',269.00,'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800',1,'2026-12-14 15:10:55'),(23,3,1,'Air Jordan 4 Retro Military Black','Jedan od najtraženijih lifestyle modela svih vremena',449.00,'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800',1,'2026-12-14 15:10:55'),(24,3,2,'Air Jordan 38','Vrhunske performanse za modernu košarku sa X-Plate tehnologijom',399.00,'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800',1,'2026-12-14 15:10:55'),(25,3,3,'Air Jordan 1 Element Gore-Tex','Vodootporna zimska verzija Jordan 1 modela',399.00,'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800',1,'2026-12-14 15:10:55'),(26,3,3,'Jordan City Boot Winterized','Robusne zimske čizme sa toplom postavom',339.00,'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800',1,'2026-12-14 15:10:55'),(27,3,4,'Jordan Post Slide','Fleksibilne jednodijelne papuče sa Jumpman logotipom',89.00,'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800',1,'2026-12-14 15:10:55'),(28,3,4,'Jordan Hydro 8','Papuče sa podesivim čičak kaišem i masažnim gazištem',119.00,'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800',1,'2026-12-14 15:10:55'),(29,3,5,'Jordan Air Zoom Renegade','Lagane patike za trčanje i kondicioni trening',259.00,'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',1,'2026-12-14 15:10:55'),(30,3,5,'Jordan Zoom Trunner Ultimate','Prozračne patike sa Zoom Air jedinicom punom dužinom',289.00,'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',1,'2026-12-14 15:10:55'),(31,4,1,'New Balance 550 White Green','Retro košarkaški model pretvoren u street-style ikonu',269.00,'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800',1,'2026-12-14 15:10:55'),(32,4,1,'New Balance 9060','Futuristička silueta sa izuzetno mekanim ABZORB đonom',349.00,'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800',1,'2026-12-14 15:10:55'),(33,4,2,'New Balance TWO WXY v4','Košarkaške patike za igrače u oba pravca sa FuelCell pjenom',289.00,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',1,'2026-12-14 15:10:55'),(34,4,2,'New Balance KAWHI III','Potpisni model Kawhi Leonarda za maksimalnu kontrolu',339.00,'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800',1,'2026-12-14 15:10:55'),(35,4,3,'New Balance 754 Winter Boot','Kožne zimske čizme sa krznenom postavom za niske temperature',279.00,'https://images.unsplash.com/photo-1542838686-37da4a9fd1b3?w=800',1,'2026-12-14 15:10:55'),(36,4,3,'New Balance Fresh Foam Hierro Mid GTX','Vodootporne poluduboke čizme sa Vibram đonom',349.00,'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800',1,'2026-12-14 15:10:55'),(37,4,4,'New Balance 200 Slide','Klasične sportske papuče sa mekanim gazištem',69.00,'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800',1,'2026-12-14 15:10:55'),(38,4,4,'New Balance RCVRY Slide','Anatomske papuče za oporavak stopala nakon treninga',89.00,'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800',1,'2026-12-14 15:10:55'),(39,4,5,'New Balance Fresh Foam X 1080v13','Vrhunska mekoća za duge dionice na asfaltu',349.00,'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',1,'2026-12-14 15:10:55'),(40,4,5,'New Balance FuelCell Rebel v4','Ultralagane i responzivne patike za brzi tempo',299.00,'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',1,'2026-12-14 15:10:55'),(41,5,1,'Puma Palermo Leather','Klasične terasne patike u autentičnim retro bojama',199.00,'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800',1,'2026-12-14 15:10:55'),(42,5,1,'Puma Suede XL','Prepoznatljiva brušena koža u modernom predimenzioniranom izdanju',209.00,'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800',1,'2026-12-14 15:10:55'),(43,5,2,'Puma MB.03 LaMelo Ball','Atraktivan dizajn i NITRO pjena za eksplozivne skokove',319.00,'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800',1,'2026-12-14 15:10:55'),(44,5,2,'Puma All-Pro NITRO','Lagane košarkaške patike sa visokim prianjanjem na parketu',269.00,'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800',1,'2026-12-14 15:10:55'),(45,5,3,'Puma Tarrenz SB III Puretex','Vodootporne kožne zimske čizme za grad i snijeg',229.00,'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800',1,'2026-12-14 15:10:55'),(46,5,3,'Puma Desierto v3 Puretex','Tople postavljene čizme sa ojačanim gumenim đonom',239.00,'https://images.unsplash.com/photo-1542838686-37da4a9fd1b3?w=800',1,'2026-12-14 15:10:55'),(47,5,4,'Puma Leadcat 2.0','Udobne papuče sa podstavljenim kaišem',65.00,'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800',1,'2026-12-14 15:10:55'),(48,5,4,'Puma Cool Cat 2.0','Lagane ljetne papuče idealne za svaki dan',59.00,'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800',1,'2026-12-14 15:10:55'),(49,5,5,'Puma Velocity NITRO 3','Svestrane patike za trčanje sa odličnom amortizacijom',259.00,'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',1,'2026-12-14 15:10:55'),(50,5,5,'Puma Deviate NITRO 2','Patike sa PWRPLATE karbonskom pločom za maksimalnu brzinu',319.00,'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',1,'2026-12-14 15:10:55'),(52,1,1,'FARUK','LETEEEEEE\r\n',88888.00,'https://cms-cdn.thesolesupplier.co.uk/2025/12/one-piece-x-nike-tn-air-max-plus-gomu-monkey-d-luffy-1.jpg',1,'2026-12-15 15:28:14');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` varchar(20) NOT NULL DEFAULT 'user',
  `created_at` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Tarik','Curevac','tarik@example.com','$2y$10$YFNx72jUdFzB5XVUnVrDDeItT6g1m5OAAxNgfyaNnfkuo49eDeYFi','admin','2026-11-01 23:03:57'),(2,'Emina','Hadzic','emina@example.com','$2y$10$e0MYzXyjpJS7Pd0RVvHwHe1V9y.k.1Z1V.Z1Z1V1Z1V1Z1V1Z1V1Z','user','2026-11-01 23:03:57'),(4,'Test','Kupac','kupac@test.ba','$2y$10$YFNx72jUdFzB5XVUnVrDDeItT6g1m5OAAxNgfyaNnfkuo49eDeYFi','user','2026-12-14 14:19:52'),(5,'Amar','Kovac','amar@gmail.com','$2y$10$q7IijF.YXAF9jjj1mlSkrupcgcrlN/6IAOIlGh7VUUB2kg6Fnbwxy','user','2026-12-15 13:59:28'),(6,'Sabina','Curevac','sabina@gmail.com','$2y$10$jd5MqJnOLbVQJIozE/dubeq3gEixBXlQG7XeqD4znyGyX5bn9.C/K','admin','2026-12-15 14:08:38');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'sneakers'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-15 15:37:08
