
-- Dumping structure for table - products
CREATE TABLE IF NOT EXISTS `products` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `layout` varchar(255) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `yearOfRelease` date DEFAULT NULL,
  `price` int DEFAULT NULL,
  `partNumber` varchar(255) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `productPage` varchar(255) DEFAULT NULL,
  `quantity` int unsigned DEFAULT NULL,
  `pdfFileName` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `partNumber` (`partNumber`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


-- Dumping data for table - products: ~10 rows (approximately)
INSERT INTO `products` (`id`, `name`, `type`, `layout`, `color`, `yearOfRelease`, `price`, `partNumber`, `img`, `productPage`, `quantity`, `pdfFileName`) VALUES
	(1, 'Pink pdf', 'pdf', 'portrait', 'pink', '2024-09-19', 10, '#PY24CPk', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/pink.png', 'PinkPdf', 1, 'pink_portrait'),
	(2, 'Yellow pdf', 'pdf', 'landscape', 'yellow', '2024-09-19', 15, '#LY24CY', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/yellow_landscape.png', 'YellowPdf', 1, 'yellow_landscape'),
	(3, 'Brown pdf', 'pdf', 'portrait', 'brown', '2022-09-19', 20, '#PY24CBr', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/brown.png', 'BrownPdf', 1, 'brown_portrait'),
	(4, 'Blue pdf', 'pdf', 'portrait', 'blue', '2024-09-19', 5, '#PY24CBl', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/blue.png', 'BluePdf', 1, 'blue_portrait'),
	(5, 'Purple pdf', 'pdf', 'landscape', 'purple', '2023-09-19', 12, '#PY24CPu', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/purple_landscape.png', 'PurplePdf', 1, 'purple_landscape'),
	(6, 'Pink pdf', 'pdf', 'landscape', 'pink', '2024-10-15', 15, '#LY24CPk', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/pink_landscape.png', 'PinkPdf', 1, 'pink_landscape'),
	(7, 'Yellow pdf', 'pdf', 'portrait', 'yellow', '2024-10-15', 10, '#PY24CY', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/yellow.png', 'YellowPdf', 1, 'yellow_portrait'),
	(8, 'Purple pdf', 'pdf', 'portrait', 'purple', '2024-10-15', 8, '#LY24CPu', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/purple.png', 'PurplePdf', 1, 'purple_portrait'),
	(9, 'Brown pdf', 'pdf', 'landscape', 'brown', '2024-10-15', 25, '#LY24CBr', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/brown_landscape.png', 'BrownPdf', 1, 'brown_landscape'),
	(10, 'Blue pdf', 'pdf', 'landscape', 'blue', '2024-10-15', 11, '#LY24CBl', 'https://zero034c-portfolio-ver-pdf-watermarker.onrender.com/blue_landscape.png', 'BluePdf', 1, 'blue_landscape');


-- Dumping structure for table - purchases
CREATE TABLE IF NOT EXISTS `purchases` (
  `uuid` varchar(50) NOT NULL,
  `items` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`items`)),
  `total_price` decimal(10,2) DEFAULT 0.00,
  `Date` date DEFAULT NULL,
  PRIMARY KEY (`uuid`)
)

-- Dumping structure for table - orders
CREATE TABLE IF NOT EXISTS `orders` (
  `order_id` int unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(50) NOT NULL,
  `id` int(14) unsigned NOT NULL,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) DEFAULT NULL,
  `layout` varchar(255) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `yearOfRelease` timestamp NULL DEFAULT NULL,
  `price` int(10) DEFAULT NULL,
  `partNumber` varchar(255) NOT NULL,
  `img` varchar(255) DEFAULT NULL,
  `productPage` varchar(255) DEFAULT NULL,
  `quantity` int(14) DEFAULT NULL,
  `pdfFileName` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  KEY `fk_orders_purchases` (`uuid`),
  CONSTRAINT `fk_orders_purchases` FOREIGN KEY (`uuid`) REFERENCES `purchases` (`uuid`) ON DELETE CASCADE ON UPDATE CASCADE
)
