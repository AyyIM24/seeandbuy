import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ElectronicsPage from './pages/ElectronicsPage';
import SamsungPage from './pages/SamsungPage';
import CartPage from './pages/CartPage';
import ProductDetailPage from './pages/ProductDetailPage'; 
import CheckoutPage from './pages/CheckoutPage'; 
import YourAccountPage from './pages/YourAccountPage'; 
import YourOrdersPage from './pages/YourOrdersPage'; 
import AdminDashboard from './pages/AdminDashboard'; 
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import StationeryPage from './pages/StationeryPage'; 
import DomsPage from './pages/DomsPage';
import './styles.css';

// --- MASTER PRODUCT DATA CONSOLIDATED AND CORRECTED (All Home Page Products) ---
const ALL_PRODUCTS = {
    // === FEATURED PRODUCTS SECTION ===
    'doms-smart-kit': { 
        id: 'doms-smart-kit', name: 'Doms Smart Kit|Combination of 12 Stationery Items', price: '₹400', image: '/products/Stationery/Doms/1.png', brand: 'Doms', stars: 5, description: "12-item stationery kit. Perfect for all school projects.", 
        thumbnailImages: ['/products/Stationery/Doms/1.png', '/products/Stationery/Doms/1.png?side', '/products/Stationery/Doms/1.png?back', '/products/Stationery/Doms/1.png?open'], // Added more stable image paths
        details: ["12-piece set", "Includes pencils, erasers", "Ideal for students"], 
        relatedProducts: [{ id: 'apsara-my-kit', name: 'Apsara My Kit', price: 200, image: '/products/Stationery/Apsara/1.webp' }, { id: 'faber-castell-acrylic', name: 'Faber-Castell Set', price: 300, image: '/products/Stationery/Faber-Castell/1.webp' }, { id: 'doms-pencil-box', name: 'Doms Pencil Box Set', price: 80, image: '/products/Stationery/Doms/2.webp' }] 
    },
    'apsara-my-kit': { 
        id: 'apsara-my-kit', name: 'Apsara My Kit|Contains 18 Stationery Items', price: '₹200', image: '/products/Stationery/Apsara/1.webp', brand: 'Apsara', stars: 5, description: "18-item stationery collection for all age groups.", 
        thumbnailImages: ['/products/Stationery/Apsara/1.webp', '/products/Stationery/Apsara/1.webp?side', '/products/Stationery/Apsara/1.webp?back'], 
        details: ["18-piece collection", "High-quality supplies"], 
        relatedProducts: [{ id: 'doms-smart-kit', name: 'Doms Smart Kit', price: 400, image: '/products/Stationery/Doms/1.png' }, { id: 'apsara-writing-kit-2', name: 'Apsara Writing Kit', price: 250, image: '/products/Stationery/Apsara/2.webp' }, { id: 'faber-castell-acrylic', name: 'Faber-Castell Set', price: 300, image: '/products/Stationery/Faber-Castell/1.webp' }] 
    },
    'doms-pencil-box': { 
        id: 'doms-pencil-box', name: 'Doms Pencil Box Set | Scale | Fancy Eraser', price: '₹80', image: '/products/Stationery/Doms/2.webp', brand: 'Doms', stars: 4, description: "Pencil box with scale and eraser. Compact and easy to carry.", 
        thumbnailImages: ['/products/Stationery/Doms/2.webp', '/products/Stationery/Doms/2.webp?open', '/products/Stationery/Doms/2.webp?back'], 
        details: ["Includes scale and eraser"], 
        relatedProducts: [{ id: 'doms-smart-kit', name: 'Doms Smart Kit', price: 400, image: '/products/Stationery/Doms/1.png' }, { id: 'faber-castell-acrylic', name: 'Faber-Castell Set', price: 300, image: '/products/Stationery/Faber-Castell/1.webp' }, { id: 'apsara-my-kit', name: 'Apsara My Kit', price: 200, image: '/products/Stationery/Apsara/1.webp' }] 
    },
    'faber-castell-acrylic': { id: 'faber-castell-acrylic', name: 'Faber-Castell Student Acrylic 9 ml Set of 24 (Red)', price: '₹300', image: '/products/Stationery/Faber-Castell/1.webp', brand: 'Faber-Castell', stars: 5, description: "24 vibrant acrylic paint tubes for artists and students.", thumbnailImages: ['/products/Stationery/Faber-Castell/1.webp'], details: ["24-tube set", "High pigmentation"], relatedProducts: [{ id: 'doms-smart-kit', name: 'Doms Smart Kit', price: 400, image: '/products/Stationery/Doms/1.png' }, { id: 'apsara-my-kit', name: 'Apsara My Kit', price: 200, image: '/products/Stationery/Apsara/1.webp' }, { id: 'doms-pencil-box', name: 'Doms Pencil Box Set', price: 80, image: '/products/Stationery/Doms/2.webp' }] },
    'black-cargo-pants': { id: 'black-cargo-pants', name: 'Black Cargo|Soft Best Quality Multiple Pockets', price: '₹800', image: '/products/Clothing/Being Human/1.webp', brand: 'Being Human', stars: 5, description: "Soft cargo pants with multiple pockets for daily wear.", thumbnailImages: ['/products/Clothing/Being Human/1.webp', '/products/Clothing/Being Human/1.webp?side'], details: ["Multiple pockets", "Soft fabric"], relatedProducts: [{ id: 'h-m-polo-tshirt', name: 'H&M Polo T-Shirt', price: 1100, image: '/products/Clothing/Addidas/1.webp' }, { id: 'clothing-h-m-2', name: 'H&M Clothing Item', price: 400, image: '/products/Clothing/H&M/1.avif' }, { id: 'clothing-adidas-2', name: 'Adidas Clothing Item', price: 400, image: '/products/Clothing/Addidas/2.webp' }] },
    'h-m-polo-tshirt': { id: 'h-m-polo-tshirt', name: 'T-Shirt|Green Lining|Best In Polo T-Shirt', price: '₹1,100', image: '/products/Clothing/Addidas/1.webp', brand: 'H&M', stars: 3, description: "Polo T-shirt with green lining. 100% cotton.", thumbnailImages: ['/products/Clothing/Addidas/1.webp', '/products/Clothing/Addidas/1.webp?back'], details: ["100% cotton"], relatedProducts: [{ id: 'black-cargo-pants', name: 'Black Cargo Pants', price: 800, image: '/products/Clothing/Being Human/1.webp' }, { id: 'clothing-h-m-2', name: 'H&M Clothing Item', price: 400, image: '/products/Clothing/H&M/1.avif' }, { id: 'clothing-adidas-2', name: 'Adidas Clothing Item', price: 400, image: '/products/Clothing/Addidas/2.webp' }] },
    's24-ultra': { id: 's24-ultra', name: 'Samsung Galaxy S24 Ultra 5G with Galaxy AI (Titanium Gray)', price: '₹94,000', image: '/products/Electronics/Samsung/1.webp', brand: 'Samsung', stars: 5, description: "Powerful Samsung flagship phone with Galaxy AI features.", thumbnailImages: ['/products/Electronics/Samsung/1.webp'], details: ["Galaxy AI", "Titanium frame"], relatedProducts: [{ id: 'samsung-fit-7', name: 'Samsung Fit 7 Watch', price: 21400, image: '/products/Electronics/Samsung/2.webp' }, { id: 'boat-storm-infinity', name: 'boAt Storm Infinity', price: 1400, image: '/products/Electronics/Boat/2.webp' }, { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', price: 134000, image: '/products/Electronics/Apple/2.webp' }] },
    'macbook-air-2025': { id: 'macbook-air-2025', name: 'Apple 2025 MacBook Air (13-inch, 256GB) - Midnight', price: '₹93,000', image: '/products/Electronics/Apple/1.webp', brand: 'Apple', stars: 5, description: "Sleek and portable M-series laptop.", thumbnailImages: ['/products/Electronics/Apple/1.webp'], details: ["M-series chip", "13-inch display"], relatedProducts: [{ id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', price: 134000, image: '/products/Electronics/Apple/2.webp' }, { id: 's24-ultra', name: 'Samsung S24 Ultra', price: 94000, image: '/products/Electronics/Samsung/1.webp' }] },
    'philips-one-blade': { id: 'philips-one-blade', name: 'Philips One Blade Face Hybrid Trimmer & Shaver For Men', price: '₹1,800', image: '/products/Home Appliences/Phillips/1.webp', brand: 'Phillips', stars: 4, description: "Versatile trimmer and shaver for face and body.", thumbnailImages: ['/products/Home Appliences/Phillips/1.webp'], details: ["Wet & dry use"], relatedProducts: [{ id: 'sony-bravia-9', name: 'Sony BRAVIA 9', price: 520100, image: '/products/Home Appliences/Sony/1.webp' }, { id: 'daikin-ac-1ton', name: 'Daikin AC', price: 28000, image: '/products/Home Appliences/Daikin/1.png' }, { id: 'sony-ps5', name: 'Sony PlayStation 5', price: 54000, image: '/products/Home Appliences/Sony/2.webp' }] },
    'sony-bravia-9': { id: 'sony-bravia-9', name: 'Sony BRAVIA 9 Series 215 cm (85 inches) 4K Ultra HD', price: '₹5,20,100', image: '/products/Home Appliences/Sony/1.webp', brand: 'Sony', stars: 5, description: "Massive 85-inch 4K TV with stunning picture quality.", thumbnailImages: ['/products/Home Appliences/Sony/1.webp'], details: ["85-inch 4K UHD"], relatedProducts: [{ id: 'sony-ps5', name: 'Sony PlayStation 5', price: 54000, image: '/products/Home Appliences/Sony/2.webp' }, { id: 'sony-ult-field-3', name: 'Sony ULT Speaker', price: 14000, image: '/products/Home Appliences/Sony/3.webp' }, { id: 'philips-one-blade', name: 'Philips One Blade', price: 1800, image: '/products/Home Appliences/Phillips/1.webp' }] },
    'sony-ult-field-3': { id: 'sony-ult-field-3', name: 'Sony New ULT Field 3 with Massive Bass| 24hr Playtime', price: '₹14,000', image: '/products/Home Appliences/Sony/3.webp', brand: 'Sony', stars: 5, description: "Portable speaker with powerful bass and long battery life.", thumbnailImages: ['/products/Home Appliences/Sony/3.webp'], details: ["24hr playtime", "Water-resistant"], relatedProducts: [{ id: 'sony-bravia-9', name: 'Sony BRAVIA 9', price: 520100, image: '/products/Home Appliences/Sony/1.webp' }, { id: 'sony-ps5', name: 'Sony PlayStation 5', price: 54000, image: '/products/Home Appliences/Sony/2.webp' }] },
    'home-decore-item-3': { id: 'home-decore-item-3', name: 'Decorative Item For Your Home|Durable Design And Quality', price: '₹200', image: '/products/Home Decore/3.webp', brand: 'C&B', stars: 5, description: "Elegant home decor piece for any room.", thumbnailImages: ['/products/Home Decore/3.webp'], details: ["Durable design"], relatedProducts: [{ id: 'home-decore-item-2', name: 'Decore Item 2', price: 400, image: '/products/Home Decore/2.webp' }, { id: 'home-decore-item-4', name: 'Decore Item 4', price: 900, image: '/products/Home Decore/4.webp' }, { id: 'home-decore-item-5', name: 'Decore Item 5', price: 5000, image: '/products/Home Decore/5.webp' }] },
    'bone-china-cups': { id: 'bone-china-cups', name: 'Set of 6 Cups And Saucers|Best Quality', price: '₹600', image: '/products/Cutlery/Bone China/1.webp', brand: 'Bone China', stars: 4, description: "Premium set of 6 cups and saucers.", thumbnailImages: ['/products/Cutlery/Bone China/1.webp'], details: ["Set of 6", "Best quality"], relatedProducts: [{ id: 'cutlery-china-2', name: 'Bone China Item 2', price: 400, image: '/products/Cutlery/Bone China/2.webp' }, { id: 'cutlery-china-3', name: 'Bone China Item 3', price: 400, image: '/products/Cutlery/Bone China/3.webp' }, { id: 'rusabl-knife-set', name: 'Rusabl Knife Set', price: 200, image: '/products/Cutlery/Rusabl/1.webp' }] },
    'iphone-16-pro-max': { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max 256 GB: 5G Black Titanium', price: '₹1,34,000', image: '/products/Electronics/Apple/2.webp', brand: 'Apple', stars: 5, description: "Latest Apple flagship phone with A18 chip.", thumbnailImages: ['/products/Electronics/Apple/2.webp'], details: ["256 GB, 5G"], relatedProducts: [{ id: 'macbook-air-2025', name: 'MacBook Air 2025', price: 93000, image: '/products/Electronics/Apple/1.webp' }, { id: 's24-ultra', name: 'Samsung S24 Ultra', price: 94000, image: '/products/Electronics/Samsung/1.webp' }] },
    'daikin-ac-1ton': { id: 'daikin-ac-1ton', name: 'Air Conditioner|2024 Model|1 Ton 4 Star', price: '₹28,000', image: '/products/Home Appliences/Daikin/1.png', brand: 'Daikin', stars: 4, description: "Daikin 1 Ton 4 Star AC for efficient cooling.", thumbnailImages: ['/products/Home Appliences/Daikin/1.png'], details: ["1 Ton, 4 Star"], relatedProducts: [{ id: 'philips-one-blade', name: 'Philips One Blade', price: 1800, image: '/products/Home Appliences/Phillips/1.webp' }, { id: 'sony-bravia-9', name: 'Sony BRAVIA 9', price: 520100, image: '/products/Home Appliences/Sony/1.webp' }, { id: 'daikin-ac-1ton', name: 'Daikin AC', price: 28000, image: '/products/Home Appliences/Daikin/1.png' }] },
    'home-decore-item-2': { id: 'home-decore-item-2', name: 'Decorative Item For Your Home|Durable Design And Quality', price: '₹400', image: '/products/Home Decore/2.webp', brand: 'C&B', stars: 5, description: "Stylish decorative piece to enhance your home.", thumbnailImages: ['/products/Home Decore/2.webp'], details: [], relatedProducts: [{ id: 'home-decore-item-3', name: 'Decore Item 3', price: 200, image: '/products/Home Decore/3.webp' }, { id: 'home-decore-item-4', name: 'Decore Item 4', price: 900, image: '/products/Home Decore/4.webp' }, { id: 'home-decore-item-1', name: 'Decore Item 1', price: 400, image: '/products/Home Decore/1.webp' }] },
    'rusabl-knife-set': { id: 'rusabl-knife-set', name: 'Set of Knife And Steel Chopping Board', price: '₹200', image: '/products/Cutlery/Rusabl/1.webp', brand: 'Rusabl', stars: 3, description: "Durable knife and steel chopping board set.", thumbnailImages: ['/products/Cutlery/Rusabl/1.webp'], details: [], relatedProducts: [{ id: 'bone-china-cups', name: 'Bone China Cups', price: 600, image: '/products/Cutlery/Bone China/1.webp' }, { id: 'cutlery-china-2', name: 'Bone China Item 2', price: 400, image: '/products/Cutlery/Bone China/2.webp' }] },
    'samsung-fit-7': { id: 'samsung-fit-7', name: 'Smart Watch Samsung Fit 7|With Extra Bands', price: '₹21,400', image: '/products/Electronics/Samsung/2.webp', brand: 'Samsung', stars: 5, description: "Samsung Fit 7 smartwatch with extra interchangeable bands.", thumbnailImages: ['/products/Electronics/Samsung/2.webp'], details: [], relatedProducts: [{ id: 's24-ultra', name: 'S24 Ultra', price: 94000, image: '/products/Electronics/Samsung/1.webp' }, { id: 'boat-storm-infinity', name: 'boAt Storm Infinity', price: 1400, image: '/products/Electronics/Boat/2.webp' }] },
    'clothing-h-m-2': { id: 'clothing-h-m-2', name: 'Clothing Item H&M', price: '₹400', image: '/products/Clothing/H&M/1.avif', brand: 'H&M', stars: 5, description: "Comfortable casual wear from H&M.", thumbnailImages: ['/products/Clothing/H&M/1.avif'], details: [], relatedProducts: [{ id: 'black-cargo-pants', name: 'Black Cargo Pants', price: 800, image: '/products/Clothing/Being Human/1.webp' }, { id: 'h-m-polo-tshirt', name: 'H&M Polo T-Shirt', price: 1100, image: '/products/Clothing/Addidas/1.webp' }] },
    'home-decore-item-1': { id: 'home-decore-item-1', name: 'Home Decore Item 3', price: '₹400', image: '/products/Home Decore/1.webp', brand: 'C&B', stars: 5, description: "Unique and attractive decor item.", thumbnailImages: ['/products/Home Decore/1.webp'], details: [], relatedProducts: [{ id: 'home-decore-item-3', name: 'Decore Item 3', price: 200, image: '/products/Home Decore/3.webp' }, { id: 'home-decore-item-2', name: 'Decore Item 2', price: 400, image: '/products/Home Decore/2.webp' }] },
    'sony-ps5': { id: 'sony-ps5', name: 'Sony PlayStation5 Gaming Console (Slim)', price: '₹54,000', image: '/products/Home Appliences/Sony/2.webp', brand: 'Sony', stars: 5, description: "Slimmed-down version of the powerful PS5 console.", thumbnailImages: ['/products/Home Appliences/Sony/2.webp'], details: ["Slim design", "825GB SSD"], relatedProducts: [{ id: 'sony-bravia-9', name: 'Sony BRAVIA 9', price: 520100, image: '/products/Home Appliences/Sony/1.webp' }, { id: 'sony-ult-field-3', name: 'Sony ULT Speaker', price: 14000, image: '/products/Home Appliences/Sony/3.webp' }] },
    'cutlery-china-2': { id: 'cutlery-china-2', name: 'Bone China Item 2', price: '₹400', image: '/products/Cutlery/Bone China/2.webp', brand: 'Bone China', stars: 5, description: "High-quality bone china cutlery item.", thumbnailImages: ['/products/Cutlery/Bone China/2.webp'], details: [], relatedProducts: [{ id: 'bone-china-cups', name: 'Bone China Cups', price: 600, image: '/products/Cutlery/Bone China/1.webp' }, { id: 'cutlery-china-3', name: 'Bone China Item 3', price: 400, image: '/products/Cutlery/Bone China/3.webp' }] },
    'clothing-adidas-2': { id: 'clothing-adidas-2', name: 'Adidas Clothing Item', price: '₹400', image: '/products/Clothing/Addidas/2.webp', brand: 'Adidas', stars: 5, description: "Stylish Adidas apparel.", thumbnailImages: ['/products/Clothing/Addidas/2.webp'], details: [], relatedProducts: [{ id: 'h-m-polo-tshirt', name: 'H&M Polo T-Shirt', price: 1100, image: '/products/Clothing/Addidas/1.webp' }, { id: 'black-cargo-pants', name: 'Black Cargo Pants', price: 800, image: '/products/Clothing/Being Human/1.webp' }] },
    'home-decore-item-4': { id: 'home-decore-item-4', name: 'Home Decore Item 4', price: '₹900', image: '/products/Home Decore/4.webp', brand: 'C&B', stars: 4, description: "Large home decorative item.", thumbnailImages: ['/products/Home Decore/4.webp'], details: [], relatedProducts: [{ id: 'home-decore-item-3', name: 'Decore Item 3', price: 200, image: '/products/Home Decore/3.webp' }, { id: 'home-decore-item-2', name: 'Decore Item 2', price: 400, image: '/products/Home Decore/2.webp' }] },
    'cutlery-china-3': { id: 'cutlery-china-3', name: 'Bone China Item 3', price: '₹400', image: '/products/Cutlery/Bone China/3.webp', brand: 'Bone China', stars: 5, description: "High-quality bone china accessory.", thumbnailImages: ['/products/Cutlery/Bone China/3.webp'], details: [], relatedProducts: [{ id: 'bone-china-cups', name: 'Bone China Cups', price: 600, image: '/products/Cutlery/Bone China/1.webp' }, { id: 'cutlery-china-2', name: 'Bone China Item 2', price: 400, image: '/products/Cutlery/Bone China/2.webp' }] },
    'apsara-writing-kit-2': { id: 'apsara-writing-kit-2', name: 'Apsara 250 Writing Kit (Blue/White)', price: '₹250', image: '/products/Stationery/Apsara/2.webp', brand: 'Apsara', stars: 4, description: "Apsara writing and drawing kit.", thumbnailImages: ['/products/Stationery/Apsara/2.webp'], details: [], relatedProducts: [{ id: 'apsara-my-kit', name: 'Apsara My Kit', price: 200, image: '/products/Stationery/Apsara/1.webp' }, { id: 'doms-smart-kit', name: 'Doms Smart Kit', price: 400, image: '/products/Stationery/Doms/1.png' }] },
    'boat-storm-infinity': { id: 'boat-storm-infinity', name: 'boAt New Launch Storm Infinity Max, 20 Days Maximum Battery', price: '₹1,400', image: '/products/Electronics/Boat/2.webp', brand: 'Boat', stars: 4, description: "boAt Storm Infinity Max smartwatch.", thumbnailImages: ['/products/Electronics/Boat/2.webp'], details: [], relatedProducts: [{ id: 'samsung-fit-7', name: 'Samsung Fit 7 Watch', price: 21400, image: '/products/Electronics/Samsung/2.webp' }, { id: 's24-ultra', name: 'S24 Ultra', price: 94000, image: '/products/Electronics/Samsung/1.webp' }] },
    'home-decore-item-5': { id: 'home-decore-item-5', name: 'Home Decore Item 5', price: '₹5,000', image: '/products/Home Decore/5.webp', brand: 'C&B', stars: 3, description: "Premium, large decorative item.", thumbnailImages: ['/products/Home Decore/5.webp'], details: [], relatedProducts: [{ id: 'home-decore-item-4', name: 'Decore Item 4', price: 900, image: '/products/Home Decore/4.webp' }, { id: 'home-decore-item-3', name: 'Decore Item 3', price: 200, image: '/products/Home Decore/3.webp' }] },
    
    // === NEW ARRIVALS SECTION (C&B Products - All Made Functional) ===
    'cnb-new-15': { id: 'cnb-new-15', name: 'C&B Product 15', price: '₹400', image: '/products/C&B Products/15.webp', brand: 'C&B', stars: 5 },
    'cnb-new-16': { id: 'cnb-new-16', name: 'C&B Product 16', price: '₹400', image: '/products/C&B Products/16.webp', brand: 'C&B', stars: 5 },
    'cnb-new-11': { id: 'cnb-new-11', name: 'C&B Product 11', price: '₹400', image: '/products/C&B Products/11.webp', brand: 'C&B', stars: 5 },
    'cnb-new-10': { id: 'cnb-new-10', name: 'C&B Product 10', price: '₹400', image: '/products/C&B Products/10.webp', brand: 'C&B', stars: 5 },
    'cnb-new-14': { id: 'cnb-new-14', name: 'C&B Product 14', price: '₹400', image: '/products/C&B Products/14.webp', brand: 'C&B', stars: 5 },
    'cnb-new-13': { id: 'cnb-new-13', name: 'C&B Product 13', price: '₹400', image: '/products/C&B Products/13.webp', brand: 'C&B', stars: 5 },
    'cnb-new-1': { id: 'cnb-new-1', name: 'C&B Product 1', price: '₹400', image: '/products/C&B Products/1.webp', brand: 'C&B', stars: 5 },
    'cnb-new-2': { id: 'cnb-new-2', name: 'C&B Product 2', price: '₹400', image: '/products/C&B Products/2.webp', brand: 'C&B', stars: 5 },
    'cnb-new-3': { id: 'cnb-new-3', name: 'C&B Product 3', price: '₹400', image: '/products/C&B Products/3.webp', brand: 'C&B', stars: 5 },
    'cnb-new-4': { id: 'cnb-new-4', name: 'C&B Product 4', price: '₹400', image: '/products/C&B Products/4.webp', brand: 'C&B', stars: 5 },
    'cnb-new-5': { id: 'cnb-new-5', name: 'C&B Product 5', price: '₹400', image: '/products/C&B Products/5.webp', brand: 'C&B', stars: 5 },
    'cnb-new-9': { id: 'cnb-new-9', name: 'C&B Product 9', price: '₹400', image: '/products/C&B Products/9.webp', brand: 'C&B', stars: 5 },
    'cnb-new-8': { id: 'cnb-new-8', name: 'C&B Product 8', price: '₹400', image: '/products/C&B Products/8.webp', brand: 'C&B', stars: 5 },
    'cnb-new-7': { id: 'cnb-new-7', name: 'C&B Product 7', price: '₹400', image: '/products/C&B Products/7.webp', brand: 'C&B', stars: 5 },
    'cnb-new-6': { id: 'cnb-new-6', name: 'C&B Product 6', price: '₹400', image: '/products/C&B Products/6.webp', brand: 'C&B', stars: 5 },
    'cnb-new-12': { id: 'cnb-new-12', name: 'C&B Product 12', price: '₹400', image: '/products/C&B Products/12.webp', brand: 'C&B', stars: 5 },
};


function App() {
    const [cartItems, setCartItems] = useState([]);
    const [user, setUser] = useState(null); 
    const [products, setProducts] = useState(ALL_PRODUCTS); // State for products

    // Check for a logged-in user on component mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogin = (username) => {
        const userData = { username };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('user');
        alert("You have been signed out.");
    };

    const onAddToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            
            const rawPrice = product.price.replace('₹', '').replace(',', '');
            const numericPrice = parseFloat(rawPrice) || 0;
            
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + (product.quantity || 1) } : item
                );
            } else {
                return [...prevItems, { ...product, quantity: product.quantity || 1, numericPrice }];
            }
        });
    };

    const onRemoveFromCart = (id) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    const onUpdateQuantity = (id, newQuantity) => {
        if (newQuantity <= 0) {
            onRemoveFromCart(id);
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.id === id ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    };
    
    // Function to clear the cart
    const onClearCart = () => {
        setCartItems([]);
    };
    
    // New function to add a product
    const onAddProduct = (newProduct) => {
      setProducts(prevProducts => ({
        ...prevProducts,
        [newProduct.id]: {
          ...newProduct,
          thumbnailImages: [newProduct.image], // Set a default thumbnail
          details: newProduct.description ? [newProduct.description] : [],
          relatedProducts: [] // Default to an empty array
        }
      }));
    };

    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage onAddToCart={onAddToCart} user={user} onLogout={handleLogout} products={products} />} />
                <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/electronics" element={<ElectronicsPage />} />
                <Route path="/samsung" element={<SamsungPage />} />
                <Route path="/aboutus" element={<AboutUsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/stationary" element={<StationeryPage />} />
                <Route path="/doms" element={<DomsPage />} />
                <Route 
                    path="/product/:productId" 
                    element={<ProductDetailPage productData={products} onAddToCart={onAddToCart} />} 
                />
                <Route path="/cart" element={<CartPage 
                    cartItems={cartItems} 
                    onRemoveFromCart={onRemoveFromCart} 
                    onUpdateQuantity={onUpdateQuantity} 
                />} />
                <Route 
                    path="/checkout" 
                    element={<CheckoutPage 
                                cartItems={cartItems} 
                                user={user} 
                                onClearCart={onClearCart} 
                            />} 
                /> 
                <Route path="/your-account" element={<YourAccountPage user={user} onLogout={handleLogout} />} />
                <Route path="/your-orders" element={<YourOrdersPage user={user} />} />
                <Route path="/admin-dashboard" element={<AdminDashboard user={user} onAddProduct={onAddProduct} onLogout={handleLogout} />} />
            </Routes>
        </Router>
    );
}

export default App;