// src/data/productData.js (You can create a new 'data' folder for this)

const PRODUCTS = {
    'doms-smart-kit': {
      id: 'doms-smart-kit',
      title: 'Doms Smart Kit|Combination of 12 Stationery Items',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/Stationery/Doms/1.png',
      thumbnailImages: [
        '/products/Stationery/Doms/1.png',
        '/products/Stationery/Doms/2.webp',
        '/products/Stationery/Doms/3.webp',
        '/products/Stationery/Doms/4.webp'
      ],
      description: "The DOMS Smart Kit is a comprehensive stationery set designed for students and artists. It includes a variety of high-quality items to meet all your creative and academic needs, packed in a single, convenient kit.",
      details: [
        "12-in-1 Stationery Kit",
        "Includes pencils, erasers, sharpeners, and more",
        "Ideal for school and home use",
        "High-quality and durable materials"
      ],
      relatedProducts: [
        { id: 'apsara-my-kit', name: 'Apsara My Kit', brand: 'Apsara', price: 200, image: '/products/Stationery/Apsara/1.webp' },
        { id: 'faber-castell-acrylic-set', name: 'Faber-Castell Acrylic Set', brand: 'Faber-Castell', price: 300, image: '/products/Stationery/Faber-Castell/1.webp' },
        { id: 'doms-pencil-box-set', name: 'Doms Pencil Box Set', brand: 'Doms', price: 80, image: '/products/Stationery/Doms/2.webp' },
      ]
    },
    'apsara-my-kit': {
      id: 'apsara-my-kit',
      title: 'Apsara My Kit|Contains 18 Stationery Items',
      price: '₹200',
      numericPrice: 200,
      rating: 5,
      mainImage: '/products/Stationery/Apsara/1.webp',
      thumbnailImages: [
        '/products/Stationery/Apsara/1.webp',
        '/products/Stationery/Apsara/2.webp',
        '/products/Stationery/Apsara/3.webp',
      ],
      description: "This Apsara My Kit is perfect for students and provides a complete set of 18 essential stationery items.",
      details: [
        "18-in-1 Stationery Kit",
        "Includes pencils, erasers, scales, and more",
        "Specifically curated for school use",
        "Trusted Apsara quality"
      ],
      relatedProducts: [
        { id: 'doms-smart-kit', name: 'Doms Smart Kit', brand: 'Doms', price: 400, image: '/products/Stationery/Doms/1.png' },
        { id: 'faber-castell-acrylic-set', name: 'Faber-Castell Acrylic Set', brand: 'Faber-Castell', price: 300, image: '/products/Stationery/Faber-Castell/1.webp' },
        { id: 'apsara-writing-kit', name: 'Apsara Writing Kit', brand: 'Apsara', price: 250, image: '/products/Stationery/Apsara/2.webp' },
      ]
    },
    'doms-pencil-box-set': {
      id: 'doms-pencil-box-set',
      title: 'Doms Pencil Box Set  | Scale   | Fancy Eraser',
      price: '₹80',
      numericPrice: 80,
      rating: 4,
      mainImage: '/products/Stationery/Doms/2.webp',
      thumbnailImages: [
        '/products/Stationery/Doms/2.webp',
        '/products/Stationery/Doms/1.png',
        '/products/Stationery/Doms/3.webp',
      ],
      description: "A comprehensive pencil box set from Doms, perfect for all your school needs.",
      details: [
        "Includes a durable pencil box, a scale, and fancy erasers.",
        "Vibrant colors and designs.",
        "Made with high-quality, non-toxic materials.",
      ],
      relatedProducts: [
        { id: 'doms-smart-kit', name: 'Doms Smart Kit', brand: 'Doms', price: 400, image: '/products/Stationery/Doms/1.png' },
        { id: 'apsara-my-kit', name: 'Apsara My Kit', brand: 'Apsara', price: 200, image: '/products/Stationery/Apsara/1.webp' },
      ]
    },
    'faber-castell-acrylic-set': {
      id: 'faber-castell-acrylic-set',
      title: 'Faber-Castell Student Acrylic 9 ml Set of 24 (Red)',
      price: '₹300',
      numericPrice: 300,
      rating: 5,
      mainImage: '/products/Stationery/Faber-Castell/1.webp',
      thumbnailImages: [
        '/products/Stationery/Faber-Castell/1.webp',
        '/products/Stationery/Faber-Castell/2.webp',
      ],
      description: "Unleash your creativity with this set of high-quality acrylic colors from Faber-Castell.",
      details: [
        "Set of 24 vibrant 9ml tubes.",
        "Quick-drying and fade-resistant.",
        "Ideal for canvas, paper, and wood.",
      ],
      relatedProducts: [
        { id: 'doms-smart-kit', name: 'Doms Smart Kit', brand: 'Doms', price: 400, image: '/products/Stationery/Doms/1.png' },
        { id: 'apsara-my-kit', name: 'Apsara My Kit', brand: 'Apsara', price: 200, image: '/products/Stationery/Apsara/1.webp' },
      ]
    },
    'black-cargo-pants': {
      id: 'black-cargo-pants',
      title: 'Black Cargo|Soft Best Quality Multiple Pockets',
      price: '₹800',
      numericPrice: 800,
      rating: 5,
      mainImage: '/products/Clothing/Being Human/1.webp',
      thumbnailImages: [
        '/products/Clothing/Being Human/1.webp',
        '/products/Clothing/Being Human/2.webp',
        '/products/Clothing/Being Human/3.webp',
      ],
      description: "These black cargo pants from Being Human offer a perfect blend of style and comfort, featuring a soft fabric and multiple functional pockets.",
      details: [
        "Premium soft cotton blend",
        "Stylish multi-pocket design",
        "Durable and comfortable for daily wear",
        "Available in multiple sizes"
      ],
      relatedProducts: [
        { id: 'green-lining-t-shirt', name: 'Green Lining T-Shirt', brand: 'H&M', price: 1100, image: '/products/Clothing/Addidas/1.webp' },
        { id: 'black-hoodie-addidas', name: 'Black Hoodie', brand: 'Addidas', price: 900, image: '/products/Clothing/Addidas/2.webp' },
      ]
    },
    'green-lining-t-shirt': {
      id: 'green-lining-t-shirt',
      title: 'T-Shirt|Green Lining|Best In Polo T-Shirt',
      price: '₹1,100',
      numericPrice: 1100,
      rating: 3,
      mainImage: '/products/Clothing/Addidas/1.webp',
      thumbnailImages: [
        '/products/Clothing/Addidas/1.webp',
        '/products/Clothing/Addidas/2.webp',
        '/products/Clothing/Addidas/3.webp',
      ],
      description: "This green lining polo T-shirt from H&M is a stylish and comfortable addition to your wardrobe, perfect for casual outings.",
      details: [
        "High-quality polo T-shirt",
        "Soft and breathable fabric",
        "Classic fit with green lining detail",
        "Durable stitching"
      ],
      relatedProducts: [
        { id: 'black-cargo-pants', name: 'Black Cargo Pants', brand: 'Being Human', price: 800, image: '/products/Clothing/Being Human/1.webp' },
        { id: 'black-hoodie-addidas', name: 'Black Hoodie', brand: 'Addidas', price: 900, image: '/products/Clothing/Addidas/2.webp' },
      ]
    },
    'samsung-galaxy-s24-ultra': {
      id: 'samsung-galaxy-s24-ultra',
      title: 'Samsung Galaxy S24 Ultra 5G with Galaxy AI (Titanium Gray)',
      price: '₹94,000',
      numericPrice: 94000,
      rating: 5,
      mainImage: '/products/Electronics/Samsung/1.webp',
      thumbnailImages: [
        '/products/Electronics/Samsung/1.webp',
        '/products/Electronics/Samsung/2.webp',
        '/products/Electronics/Samsung/3.webp',
        '/products/Electronics/Samsung/4.webp',
      ],
      description: "Experience the next level of mobile technology with the Samsung Galaxy S24 Ultra. Powered by Galaxy AI, this phone is designed to enhance your daily life with smart features and powerful performance.",
      details: [
        "Dynamic AMOLED 2X display",
        "Quad-camera system with a 200MP main sensor",
        "Built-in S Pen",
        "Galaxy AI features"
      ],
      relatedProducts: [
        { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', brand: 'Apple', price: 134000, image: '/products/Electronics/Apple/2.webp' },
        { id: 'macbook-air-2025', name: 'MacBook Air (13-inch)', brand: 'Apple', price: 93000, image: '/products/Electronics/Apple/1.webp' },
      ]
    },
    'macbook-air-2025': {
      id: 'macbook-air-2025',
      title: 'Apple 2025 MacBook Air (13-inch, 256GB) - Midnight',
      price: '₹93,000',
      numericPrice: 93000,
      rating: 5,
      mainImage: '/products/Electronics/Apple/1.webp',
      thumbnailImages: [
        '/products/Electronics/Apple/1.webp',
        '/products/Electronics/Apple/2.webp',
        '/products/Electronics/Apple/3.webp',
      ],
      description: "The 2025 MacBook Air is designed for incredible performance and stunning design, making it the perfect companion for work and play.",
      details: [
        "M4 Chip",
        "Liquid Retina display",
        "All-day battery life",
        "Fanless design for silent operation"
      ],
      relatedProducts: [
        { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', brand: 'Apple', price: 134000, image: '/products/Electronics/Apple/2.webp' },
        { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 94000, image: '/products/Electronics/Samsung/1.webp' },
      ]
    },
    'phillips-one-blade-trimmer': {
      id: 'phillips-one-blade-trimmer',
      title: 'Philips One Blade Face Hybrid Trimmer & Shaver For Men',
      price: '₹1,800',
      numericPrice: 1800,
      rating: 4,
      mainImage: '/products/Home Appliences/Phillips/1.webp',
      thumbnailImages: [
        '/products/Home Appliences/Phillips/1.webp',
        '/products/Home Appliences/Phillips/2.webp',
        '/products/Home Appliences/Phillips/3.webp',
      ],
      description: "The Philips OneBlade is a revolutionary new hybrid styler that can trim, shave, and create clean lines on any length of hair.",
      details: [
        "Trim, edge, and shave",
        "OneBlade technology",
        "Water resistant",
        "Rechargeable battery"
      ],
      relatedProducts: [
        { id: 'daikin-air-conditioner', name: 'Daikin Air Conditioner', brand: 'Daikin', price: 28000, image: '/products/Home Appliences/Daikin/1.png' },
        { id: 'sony-bravia-9-series-tv', name: 'Sony BRAVIA 9 Series', brand: 'Sony', price: 520100, image: '/products/Home Appliences/Sony/1.webp' },
      ]
    },
    'sony-bravia-9-series-tv': {
      id: 'sony-bravia-9-series-tv',
      title: 'Sony BRAVIA 9 Series 215 cm (85 inches) 4K Ultra HD',
      price: '₹5,20,100',
      numericPrice: 520100,
      rating: 5,
      mainImage: '/products/Home Appliences/Sony/1.webp',
      thumbnailImages: [
        '/products/Home Appliences/Sony/1.webp',
        '/products/Home Appliences/Sony/2.webp',
        '/products/Home Appliences/Sony/3.webp',
      ],
      description: "Immerse yourself in a world of breathtaking visuals with the Sony BRAVIA 9 Series, featuring 4K Ultra HD resolution and advanced display technologies.",
      details: [
        "85-inch 4K Ultra HD display",
        "Cognitive Processor XR",
        "Google TV with voice remote",
        "Perfect for movies and gaming"
      ],
      relatedProducts: [
        { id: 'daikin-air-conditioner', name: 'Daikin Air Conditioner', brand: 'Daikin', price: 28000, image: '/products/Home Appliences/Daikin/1.png' },
        { id: 'phillips-one-blade-trimmer', name: 'Philips One Blade', brand: 'Phillips', price: 1800, image: '/products/Home Appliences/Phillips/1.webp' },
      ]
    },
    'sony-ult-field-3-speaker': {
      id: 'sony-ult-field-3-speaker',
      title: 'Sony New ULT Field 3 with Massive Bass| 24hr Playtime',
      price: '₹14,000',
      numericPrice: 14000,
      rating: 5,
      mainImage: '/products/Home Appliences/Sony/3.webp',
      thumbnailImages: [
        '/products/Home Appliences/Sony/3.webp',
        '/products/Home Appliences/Sony/1.webp',
        '/products/Home Appliences/Sony/2.webp',
      ],
      description: "Get ready to feel the music with the Sony ULT Field 3 portable speaker, delivering massive bass and long-lasting battery life.",
      details: [
        "ULT POWER SOUND for deep bass",
        "Up to 24 hours of playtime",
        "Waterproof and dustproof design",
        "Bluetooth connectivity"
      ],
      relatedProducts: [
        { id: 'sony-bravia-9-series-tv', name: 'Sony BRAVIA 9 Series', brand: 'Sony', price: 520100, image: '/products/Home Appliences/Sony/1.webp' },
        { id: 'sony-playstation5-slim', name: 'Sony PlayStation5', brand: 'Sony', price: 54000, image: '/products/Home Appliences/Sony/2.webp' },
      ]
    },
    'decorative-item-1': {
      id: 'decorative-item-1',
      title: 'Decorative Item For Your Home|Durable Design And Quality',
      price: '₹200',
      numericPrice: 200,
      rating: 5,
      mainImage: '/products/Home Decore/3.webp',
      thumbnailImages: [
        '/products/Home Decore/3.webp',
        '/products/Home Decore/2.webp',
        '/products/Home Decore/4.webp',
      ],
      description: "A beautiful decorative piece to enhance the look and feel of your home interior.",
      details: [
        "Made with durable and long-lasting materials.",
        "Elegant design that complements any decor.",
        "Perfect for living rooms, bedrooms, or offices.",
      ],
      relatedProducts: [
        { id: 'decorative-item-2', name: 'Decorative Item 2', brand: 'C&B', price: 400, image: '/products/Home Decore/2.webp' },
        { id: 'decorative-item-3', name: 'Decorative Item 3', brand: 'C&B', price: 900, image: '/products/Home Decore/4.webp' },
      ]
    },
    'bone-china-cups-saucers': {
      id: 'bone-china-cups-saucers',
      title: 'Set of 6 Cups And Saucers|Best Quality ',
      price: '₹600',
      numericPrice: 600,
      rating: 4,
      mainImage: '/products/Cutlery/Bone China/1.webp',
      thumbnailImages: [
        '/products/Cutlery/Bone China/1.webp',
        '/products/Cutlery/Bone China/2.webp',
        '/products/Cutlery/Bone China/3.webp',
      ],
      description: "Enjoy your morning tea or coffee in style with this elegant set of bone china cups and saucers.",
      details: [
        "Set includes 6 cups and 6 saucers.",
        "High-quality bone china for durability and a premium feel.",
        "Dishwasher safe and easy to clean.",
      ],
      relatedProducts: [
        { id: 'rusabl-knife-board-set', name: 'Rusabl Knife Set', brand: 'Rusabl', price: 200, image: '/products/Cutlery/Rusabl/1.webp' },
        { id: 'bone-china-cutlery-set', name: 'Bone China Cutlery Set', brand: 'Bone China', price: 400, image: '/products/Cutlery/Bone China/2.webp' },
      ]
    },
    'iphone-16-pro-max': {
      id: 'iphone-16-pro-max',
      title: 'iPhone 16 Pro Max 256 GB: 5G Black Titanium',
      price: '₹1,34,000',
      numericPrice: 134000,
      rating: 5,
      mainImage: '/products/Electronics/Apple/2.webp',
      thumbnailImages: [
        '/products/Electronics/Apple/2.webp',
        '/products/Electronics/Apple/1.webp',
        '/products/Electronics/Apple/3.webp',
      ],
      description: "The iPhone 16 Pro Max offers cutting-edge technology, a stunning display, and a powerful new chipset for an unparalleled user experience.",
      details: [
        "5G connectivity",
        "Pro camera system",
        "Dynamic Island",
        "A18 Bionic chip"
      ],
      relatedProducts: [
        { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 94000, image: '/products/Electronics/Samsung/1.webp' },
        { id: 'macbook-air-2025', name: 'MacBook Air (13-inch)', brand: 'Apple', price: 93000, image: '/products/Electronics/Apple/1.webp' },
      ]
    },
    'daikin-air-conditioner': {
      id: 'daikin-air-conditioner',
      title: 'Air Conditioner|2024 Model|1 Ton 4 Star',
      price: '₹28,000',
      numericPrice: 28000,
      rating: 4,
      mainImage: '/products/Home Appliences/Daikin/1.png',
      thumbnailImages: [
        '/products/Home Appliences/Daikin/1.png',
        '/products/Home Appliences/Daikin/2.webp',
        '/products/Home Appliences/Daikin/3.webp',
      ],
      description: "The Daikin 2024 model 1 Ton 4 Star inverter AC provides powerful cooling with energy efficiency, perfect for keeping your room comfortable.",
      details: [
        "1 Ton capacity",
        "4 Star energy rating",
        "Inverter technology for energy savings",
        "Quiet operation"
      ],
      relatedProducts: [
        { id: 'phillips-one-blade-trimmer', name: 'Philips One Blade', brand: 'Phillips', price: 1800, image: '/products/Home Appliences/Phillips/1.webp' },
        { id: 'sony-bravia-9-series-tv', name: 'Sony BRAVIA 9 Series', brand: 'Sony', price: 520100, image: '/products/Home Appliences/Sony/1.webp' },
      ]
    },
    'decorative-item-2': {
      id: 'decorative-item-2',
      title: 'Decorative Item For Your Home|Durable Design And Quality',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/Home Decore/2.webp',
      thumbnailImages: [
        '/products/Home Decore/2.webp',
        '/products/Home Decore/1.webp',
        '/products/Home Decore/3.webp',
      ],
      description: "A beautiful vase to enhance your home's ambiance, made with high-quality materials for a stunning finish.",
      details: [
        "Made with durable and long-lasting materials.",
        "Elegant design that complements any decor.",
        "Perfect for living rooms, bedrooms, or offices.",
      ],
      relatedProducts: [
        { id: 'decorative-item-1', name: 'Decorative Item 1', brand: 'C&B', price: 200, image: '/products/Home Decore/3.webp' },
        { id: 'decorative-item-3', name: 'Decorative Item 3', brand: 'C&B', price: 900, image: '/products/Home Decore/4.webp' },
      ]
    },
    'rusabl-knife-board-set': {
      id: 'rusabl-knife-board-set',
      title: 'Set of Knife And Steel Chopping Board',
      price: '₹200',
      numericPrice: 200,
      rating: 3,
      mainImage: '/products/Cutlery/Rusabl/1.webp',
      thumbnailImages: [
        '/products/Cutlery/Rusabl/1.webp',
        '/products/Cutlery/Rusabl/2.webp',
      ],
      description: "A durable and hygienic kitchen set from Rusabl, perfect for all your cooking needs.",
      details: [
        "High-quality steel knife for precision cutting.",
        "Durable steel chopping board, easy to clean.",
        "Ergonomic handle for a comfortable grip.",
      ],
      relatedProducts: [
        { id: 'bone-china-cups-saucers', name: 'Bone China Cups Set', brand: 'Bone China', price: 600, image: '/products/Cutlery/Bone China/1.webp' },
        { id: 'bone-china-cutlery-set', name: 'Bone China Cutlery Set', brand: 'Bone China', price: 400, image: '/products/Cutlery/Bone China/2.webp' },
      ]
    },
    'samsung-fit-7-smart-watch': {
      id: 'samsung-fit-7-smart-watch',
      title: 'Samsung Fit 7 Smart Watch | With Extra Bands',
      price: '₹21,400',
      numericPrice: 21400,
      rating: 5,
      mainImage: '/products/Electronics/Samsung/2.webp',
      thumbnailImages: [
        '/products/Electronics/Samsung/2.webp',
        '/products/Electronics/Samsung/1.webp',
        '/products/Electronics/Samsung/3.webp',
      ],
      description: "The Samsung Fit 7 smartwatch is your perfect fitness companion, tracking your workouts, heart rate, and more with style and precision.",
      details: [
        "Advanced fitness tracking",
        "Includes extra bands",
        "Sleep and heart rate monitoring",
        "Long-lasting battery"
      ],
      relatedProducts: [
        { id: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 94000, image: '/products/Electronics/Samsung/1.webp' },
        { id: 'boat-storm-infinity-max', name: 'boAt Storm Infinity', brand: 'Boat', price: 1400, image: '/products/Electronics/Boat/2.webp' },
      ]
    },
    'h&m-blue-t-shirt': {
      id: 'h&m-blue-t-shirt',
      title: 'H&M Blue T-Shirt | Best In Quality',
      price: '₹800',
      numericPrice: 800,
      rating: 5,
      mainImage: '/products/Clothing/H&M/1.avif',
      thumbnailImages: [
        '/products/Clothing/H&M/1.avif',
      ],
      description: "A comfortable and stylish blue t-shirt from H&M, perfect for a casual look.",
      details: [
        "Made with soft cotton fabric.",
        "Durable stitching for long-lasting wear.",
        "Classic fit and design.",
      ],
      relatedProducts: [
        { id: 'green-lining-t-shirt', name: 'Green Lining T-Shirt', brand: 'H&M', price: 1100, image: '/products/Clothing/Addidas/1.webp' },
        { id: 'black-cargo-pants', name: 'Black Cargo Pants', brand: 'Being Human', price: 800, image: '/products/Clothing/Being Human/1.webp' },
      ]
    },
    'decorative-vase-1': {
      id: 'decorative-vase-1',
      title: 'Decorative Item For Your Home | Elegant Vase',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/Home Decore/1.webp',
      thumbnailImages: [
        '/products/Home Decore/1.webp',
        '/products/Home Decore/2.webp',
        '/products/Home Decore/3.webp',
      ],
      description: "An elegant vase that can be used as a centerpiece or a corner accent to elevate your home's decor.",
      details: [
        "Made with durable and long-lasting materials.",
        "Elegant design that complements any decor.",
        "Perfect for living rooms, bedrooms, or offices.",
      ],
      relatedProducts: [
        { id: 'decorative-item-1', name: 'Decorative Item 1', brand: 'C&B', price: 200, image: '/products/Home Decore/3.webp' },
        { id: 'decorative-item-2', name: 'Decorative Item 2', brand: 'C&B', price: 400, image: '/products/Home Decore/2.webp' },
      ]
    },
    'sony-playstation5-slim': {
      id: 'sony-playstation5-slim',
      title: 'Sony PlayStation5 Gaming Console (Slim)',
      price: '₹54,000',
      numericPrice: 54000,
      rating: 5,
      mainImage: '/products/Home Appliences/Sony/2.webp',
      thumbnailImages: [
        '/products/Home Appliences/Sony/2.webp',
        '/products/Home Appliences/Sony/1.webp',
        '/products/Home Appliences/Sony/3.webp',
      ],
      description: "The new PlayStation 5 Slim offers the same powerful performance in a smaller, sleeker design.",
      details: [
        "High-speed SSD for lightning-fast loading",
        "Ray Tracing for realistic graphics",
        "Tempest 3D AudioTech",
        "Includes one DualSense wireless controller"
      ],
      relatedProducts: [
        { id: 'sony-bravia-9-series-tv', name: 'Sony BRAVIA 9 Series', brand: 'Sony', price: 520100, image: '/products/Home Appliences/Sony/1.webp' },
        { id: 'sony-ult-field-3-speaker', name: 'Sony ULT Field 3', brand: 'Sony', price: 14000, image: '/products/Home Appliences/Sony/3.webp' },
      ]
    },
    'bone-china-cutlery-set': {
      id: 'bone-china-cutlery-set',
      title: 'Bone China Cutlery Set',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/Cutlery/Bone China/2.webp',
      thumbnailImages: [
        '/products/Cutlery/Bone China/2.webp',
        '/products/Cutlery/Bone China/1.webp',
        '/products/Cutlery/Bone China/3.webp',
      ],
      description: "An elegant cutlery set from Bone China, perfect for your dining table.",
      details: [
        "Set includes forks, spoons, and knives.",
        "Made from high-quality, durable materials.",
        "Stylish and comfortable design.",
      ],
      relatedProducts: [
        { id: 'bone-china-cups-saucers', name: 'Bone China Cups Set', brand: 'Bone China', price: 600, image: '/products/Cutlery/Bone China/1.webp' },
        { id: 'bone-china-dinner-set', name: 'Bone China Dinner Set', brand: 'Bone China', price: 400, image: '/products/Cutlery/Bone China/3.webp' },
      ]
    },
    'black-hoodie-addidas': {
      id: 'black-hoodie-addidas',
      title: 'Adidas Black Hoodie | All-Season Comfort',
      price: '₹900',
      numericPrice: 900,
      rating: 5,
      mainImage: '/products/Clothing/Addidas/2.webp',
      thumbnailImages: [
        '/products/Clothing/Addidas/2.webp',
        '/products/Clothing/Addidas/1.webp',
      ],
      description: "Stay warm and stylish with this classic black hoodie from Adidas, designed for comfort and durability.",
      details: [
        "Soft and warm fabric.",
        "Adjustable hood with drawstrings.",
        "Front pocket for convenience.",
      ],
      relatedProducts: [
        { id: 'green-lining-t-shirt', name: 'Green Lining T-Shirt', brand: 'H&M', price: 1100, image: '/products/Clothing/Addidas/1.webp' },
        { id: 'black-cargo-pants', name: 'Black Cargo Pants', brand: 'Being Human', price: 800, image: '/products/Clothing/Being Human/1.webp' },
      ]
    },
    'decorative-item-3': {
      id: 'decorative-item-3',
      title: 'Decorative Item For Your Home | Wall Hanging',
      price: '₹900',
      numericPrice: 900,
      rating: 4,
      mainImage: '/products/Home Decore/4.webp',
      thumbnailImages: [
        '/products/Home Decore/4.webp',
        '/products/Home Decore/1.webp',
      ],
      description: "An elegant wall hanging that adds a touch of sophistication to your living space.",
      details: [
        "Handcrafted with intricate details.",
        "Easy to mount on any wall.",
        "Made with durable and lightweight materials.",
      ],
      relatedProducts: [
        { id: 'decorative-item-1', name: 'Decorative Item 1', brand: 'C&B', price: 200, image: '/products/Home Decore/3.webp' },
        { id: 'decorative-item-2', name: 'Decorative Item 2', brand: 'C&B', price: 400, image: '/products/Home Decore/2.webp' },
      ]
    },
    'bone-china-dinner-set': {
      id: 'bone-china-dinner-set',
      title: 'Bone China Dinner Set | 20 Pcs',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/Cutlery/Bone China/3.webp',
      thumbnailImages: [
        '/products/Cutlery/Bone China/3.webp',
        '/products/Cutlery/Bone China/1.webp',
        '/products/Cutlery/Bone China/2.webp',
      ],
      description: "A complete dinner set for your family, made with high-quality bone china.",
      details: [
        "Set includes 4 full plates, 4 quarter plates, 4 bowls, and 4 spoons.",
        "Elegant design, perfect for any occasion.",
        "Microwave and dishwasher safe.",
      ],
      relatedProducts: [
        { id: 'bone-china-cups-saucers', name: 'Bone China Cups Set', brand: 'Bone China', price: 600, image: '/products/Cutlery/Bone China/1.webp' },
        { id: 'bone-china-cutlery-set', name: 'Bone China Cutlery Set', brand: 'Bone China', price: 400, image: '/products/Cutlery/Bone China/2.webp' },
      ]
    },
    'apsara-writing-kit': {
      id: 'apsara-writing-kit',
      title: 'Apsara 250 Writing Kit (Blue/White)',
      price: '₹250',
      numericPrice: 250,
      rating: 4,
      mainImage: '/products/Stationery/Apsara/2.webp',
      thumbnailImages: [
        '/products/Stationery/Apsara/2.webp',
        '/products/Stationery/Apsara/1.webp',
        '/products/Stationery/Apsara/3.webp',
      ],
      description: "The Apsara writing kit has everything you need to get your schoolwork done.",
      details: [
        "Includes pencils, erasers, sharpeners, and a ruler.",
        "High-quality materials for a smooth writing experience.",
        "Ideal for students of all ages.",
      ],
      relatedProducts: [
        { id: 'doms-smart-kit', name: 'Doms Smart Kit', brand: 'Doms', price: 400, image: '/products/Stationery/Doms/1.png' },
        { id: 'apsara-my-kit', name: 'Apsara My Kit', brand: 'Apsara', price: 200, image: '/products/Stationery/Apsara/1.webp' },
      ]
    },
    'boat-storm-infinity-max': {
      id: 'boat-storm-infinity-max',
      title: 'boAt New Launch Storm Infinity Max, 20 Days Maximum Battery',
      price: '₹1,400',
      numericPrice: 1400,
      rating: 4,
      mainImage: '/products/Electronics/Boat/2.webp',
      thumbnailImages: [
        '/products/Electronics/Boat/2.webp',
        '/products/Electronics/Boat/1.webp',
        '/products/Electronics/Boat/3.webp',
      ],
      description: "The boAt Storm Infinity Max smartwatch offers a large display and a massive battery life, keeping you connected for days on a single charge.",
      details: [
        "20-day battery life",
        "Large HD display",
        "Multiple sports modes",
        "Water resistant"
      ],
      relatedProducts: [
        { id: 'samsung-fit-7-smart-watch', name: 'Samsung Smart Watch', brand: 'Samsung', price: 21400, image: '/products/Electronics/Samsung/2.webp' },
        { id: 'macbook-air-2025', name: 'MacBook Air (13-inch)', brand: 'Apple', price: 93000, image: '/products/Electronics/Apple/1.webp' },
      ]
    },
    'decorative-item-4': {
      id: 'decorative-item-4',
      title: 'Decorative Item For Your Home | Elegant Flower Pot',
      price: '₹5,000',
      numericPrice: 5000,
      rating: 3,
      mainImage: '/products/Home Decore/5.webp',
      thumbnailImages: [
        '/products/Home Decore/5.webp',
        '/products/Home Decore/1.webp',
        '/products/Home Decore/2.webp',
      ],
      description: "A beautiful and large flower pot that adds a touch of nature and elegance to your living space.",
      details: [
        "Made with durable and high-quality ceramic.",
        "Unique design that complements any decor.",
        "Perfect for both indoor and outdoor use.",
      ],
      relatedProducts: [
        { id: 'decorative-item-1', name: 'Decorative Item 1', brand: 'C&B', price: 200, image: '/products/Home Decore/3.webp' },
        { id: 'decorative-item-2', name: 'Decorative Item 2', brand: 'C&B', price: 400, image: '/products/Home Decore/2.webp' },
      ]
    },
    // New Arrivals section products
    'cb-product-15': {
      id: 'cb-product-15',
      title: 'C&B Product | 15',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/15.webp',
      thumbnailImages: [
        '/products/C&B Products/15.webp',
        '/products/C&B Products/16.webp',
        '/products/C&B Products/11.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-16', name: 'C&B Product 16', brand: 'C&B', price: 400, image: '/products/C&B Products/16.webp' },
        { id: 'cb-product-11', name: 'C&B Product 11', brand: 'C&B', price: 400, image: '/products/C&B Products/11.webp' },
      ]
    },
    'cb-product-16': {
      id: 'cb-product-16',
      title: 'C&B Product | 16',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/16.webp',
      thumbnailImages: [
        '/products/C&B Products/16.webp',
        '/products/C&B Products/15.webp',
        '/products/C&B Products/11.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-15', name: 'C&B Product 15', brand: 'C&B', price: 400, image: '/products/C&B Products/15.webp' },
        { id: 'cb-product-11', name: 'C&B Product 11', brand: 'C&B', price: 400, image: '/products/C&B Products/11.webp' },
      ]
    },
    'cb-product-11': {
      id: 'cb-product-11',
      title: 'C&B Product | 11',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/11.webp',
      thumbnailImages: [
        '/products/C&B Products/11.webp',
        '/products/C&B Products/15.webp',
        '/products/C&B Products/16.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-15', name: 'C&B Product 15', brand: 'C&B', price: 400, image: '/products/C&B Products/15.webp' },
        { id: 'cb-product-16', name: 'C&B Product 16', brand: 'C&B', price: 400, image: '/products/C&B Products/16.webp' },
      ]
    },
    'cb-product-10': {
      id: 'cb-product-10',
      title: 'C&B Product | 10',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/10.webp',
      thumbnailImages: [
        '/products/C&B Products/10.webp',
        '/products/C&B Products/9.webp',
        '/products/C&B Products/8.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-9', name: 'C&B Product 9', brand: 'C&B', price: 400, image: '/products/C&B Products/9.webp' },
        { id: 'cb-product-8', name: 'C&B Product 8', brand: 'C&B', price: 400, image: '/products/C&B Products/8.webp' },
      ]
    },
    'cb-product-14': {
      id: 'cb-product-14',
      title: 'C&B Product | 14',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/14.webp',
      thumbnailImages: [
        '/products/C&B Products/14.webp',
        '/products/C&B Products/13.webp',
        '/products/C&B Products/1.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-13', name: 'C&B Product 13', brand: 'C&B', price: 400, image: '/products/C&B Products/13.webp' },
        { id: 'cb-product-1', name: 'C&B Product 1', brand: 'C&B', price: 400, image: '/products/C&B Products/1.webp' },
      ]
    },
    'cb-product-13': {
      id: 'cb-product-13',
      title: 'C&B Product | 13',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/13.webp',
      thumbnailImages: [
        '/products/C&B Products/13.webp',
        '/products/C&B Products/14.webp',
        '/products/C&B Products/1.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-14', name: 'C&B Product 14', brand: 'C&B', price: 400, image: '/products/C&B Products/14.webp' },
        { id: 'cb-product-1', name: 'C&B Product 1', brand: 'C&B', price: 400, image: '/products/C&B Products/1.webp' },
      ]
    },
    'cb-product-1': {
      id: 'cb-product-1',
      title: 'C&B Product | 1',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/1.webp',
      thumbnailImages: [
        '/products/C&B Products/1.webp',
        '/products/C&B Products/2.webp',
        '/products/C&B Products/3.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-2', name: 'C&B Product 2', brand: 'C&B', price: 400, image: '/products/C&B Products/2.webp' },
        { id: 'cb-product-3', name: 'C&B Product 3', brand: 'C&B', price: 400, image: '/products/C&B Products/3.webp' },
      ]
    },
    'cb-product-2': {
      id: 'cb-product-2',
      title: 'C&B Product | 2',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/2.webp',
      thumbnailImages: [
        '/products/C&B Products/2.webp',
        '/products/C&B Products/1.webp',
        '/products/C&B Products/3.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-1', name: 'C&B Product 1', brand: 'C&B', price: 400, image: '/products/C&B Products/1.webp' },
        { id: 'cb-product-3', name: 'C&B Product 3', brand: 'C&B', price: 400, image: '/products/C&B Products/3.webp' },
      ]
    },
    'cb-product-3': {
      id: 'cb-product-3',
      title: 'C&B Product | 3',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/3.webp',
      thumbnailImages: [
        '/products/C&B Products/3.webp',
        '/products/C&B Products/1.webp',
        '/products/C&B Products/2.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-1', name: 'C&B Product 1', brand: 'C&B', price: 400, image: '/products/C&B Products/1.webp' },
        { id: 'cb-product-2', name: 'C&B Product 2', brand: 'C&B', price: 400, image: '/products/C&B Products/2.webp' },
      ]
    },
    'cb-product-4': {
      id: 'cb-product-4',
      title: 'C&B Product | 4',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/4.webp',
      thumbnailImages: [
        '/products/C&B Products/4.webp',
        '/products/C&B Products/5.webp',
        '/products/C&B Products/9.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-5', name: 'C&B Product 5', brand: 'C&B', price: 400, image: '/products/C&B Products/5.webp' },
        { id: 'cb-product-9', name: 'C&B Product 9', brand: 'C&B', price: 400, image: '/products/C&B Products/9.webp' },
      ]
    },
    'cb-product-5': {
      id: 'cb-product-5',
      title: 'C&B Product | 5',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/5.webp',
      thumbnailImages: [
        '/products/C&B Products/5.webp',
        '/products/C&B Products/4.webp',
        '/products/C&B Products/9.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-4', name: 'C&B Product 4', brand: 'C&B', price: 400, image: '/products/C&B Products/4.webp' },
        { id: 'cb-product-9', name: 'C&B Product 9', brand: 'C&B', price: 400, image: '/products/C&B Products/9.webp' },
      ]
    },
    'cb-product-9': {
      id: 'cb-product-9',
      title: 'C&B Product | 9',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/9.webp',
      thumbnailImages: [
        '/products/C&B Products/9.webp',
        '/products/C&B Products/8.webp',
        '/products/C&B Products/7.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-8', name: 'C&B Product 8', brand: 'C&B', price: 400, image: '/products/C&B Products/8.webp' },
        { id: 'cb-product-7', name: 'C&B Product 7', brand: 'C&B', price: 400, image: '/products/C&B Products/7.webp' },
      ]
    },
    'cb-product-8': {
      id: 'cb-product-8',
      title: 'C&B Product | 8',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/8.webp',
      thumbnailImages: [
        '/products/C&B Products/8.webp',
        '/products/C&B Products/9.webp',
        '/products/C&B Products/7.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-9', name: 'C&B Product 9', brand: 'C&B', price: 400, image: '/products/C&B Products/9.webp' },
        { id: 'cb-product-7', name: 'C&B Product 7', brand: 'C&B', price: 400, image: '/products/C&B Products/7.webp' },
      ]
    },
    'cb-product-7': {
      id: 'cb-product-7',
      title: 'C&B Product | 7',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/7.webp',
      thumbnailImages: [
        '/products/C&B Products/7.webp',
        '/products/C&B Products/8.webp',
        '/products/C&B Products/9.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-8', name: 'C&B Product 8', brand: 'C&B', price: 400, image: '/products/C&B Products/8.webp' },
        { id: 'cb-product-9', name: 'C&B Product 9', brand: 'C&B', price: 400, image: '/products/C&B Products/9.webp' },
      ]
    },
    'cb-product-6': {
      id: 'cb-product-6',
      title: 'C&B Product | 6',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/6.webp',
      thumbnailImages: [
        '/products/C&B Products/6.webp',
        '/products/C&B Products/7.webp',
        '/products/C&B Products/8.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-7', name: 'C&B Product 7', brand: 'C&B', price: 400, image: '/products/C&B Products/7.webp' },
        { id: 'cb-product-8', name: 'C&B Product 8', brand: 'C&B', price: 400, image: '/products/C&B Products/8.webp' },
      ]
    },
    'cb-product-12': {
      id: 'cb-product-12',
      title: 'C&B Product | 12',
      price: '₹400',
      numericPrice: 400,
      rating: 5,
      mainImage: '/products/C&B Products/12.webp',
      thumbnailImages: [
        '/products/C&B Products/12.webp',
        '/products/C&B Products/11.webp',
        '/products/C&B Products/13.webp',
      ],
      description: "A placeholder product from C&B, ready to be customized.",
      details: [
        "High-quality and durable.",
        "Modern design.",
        "Versatile use.",
      ],
      relatedProducts: [
        { id: 'cb-product-11', name: 'C&B Product 11', brand: 'C&B', price: 400, image: '/products/C&B Products/11.webp' },
        { id: 'cb-product-13', name: 'C&B Product 13', brand: 'C&B', price: 400, image: '/products/C&B Products/13.webp' },
      ]
    },
  };
  
  export default PRODUCTS;