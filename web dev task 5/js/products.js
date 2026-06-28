/* ==========================================================================
   SHOPSPHERE - STATIC PRODUCT DATABASE (products.js)
   ========================================================================== */

const PRODUCTS = [
    {
        id: "e1",
        name: "ShopSphere Aura Pro Wireless Headphones",
        category: "Electronics",
        brand: "AuraSound",
        price: 199.99,
        discount: 15, // 15% discount
        rating: 4.8,
        reviews: 245,
        stock: 12,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        badge: "Hot Deal",
        featured: true,
        latest: false,
        bestSeller: true,
        description: "Experience premium active noise cancelling wireless headphones. Aura Pro delivers studio-quality audio, seamless Bluetooth 5.2 connectivity, and an incredible 40 hours of battery life with speed-charge capabilities.",
        specifications: {
            "Driver Size": "40 mm",
            "Battery Life": "Up to 40 Hours",
            "Connectivity": "Bluetooth 5.2, 3.5mm Jack",
            "Weight": "250g",
            "Noise Cancelling": "Hybrid ANC Active Noise Cancellation"
        },
        colors: ["#0f172a", "#6366f1", "#e2e8f0"],
        sizes: []
    },
    {
        id: "e2",
        name: "ShopSphere Chrono Elite Smartwatch",
        category: "Electronics",
        brand: "ChronoCorp",
        price: 249.99,
        discount: 10,
        rating: 4.6,
        reviews: 189,
        stock: 8,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
        badge: "New",
        featured: true,
        latest: true,
        bestSeller: false,
        description: "Stay connected, active, and stylish. Chrono Elite tracks continuous heart rate, sleep quality, and workouts with multi-sport modes. Features an ultra-bright AMOLED display and integrated GPS navigation.",
        specifications: {
            "Display": "1.43 inch AMOLED Touch",
            "Battery Life": "Up to 10 Days",
            "Waterproof Rating": "5 ATM",
            "Sensors": "Heart Rate, SpO2, Accelerometer, Gyroscope",
            "Compatibility": "iOS & Android"
        },
        colors: ["#0f172a", "#ef4444", "#3b82f6"],
        sizes: []
    },
    {
        id: "e3",
        name: "Nova-V Smartphone 128GB",
        category: "Electronics",
        brand: "NovaTech",
        price: 699.99,
        discount: 0,
        rating: 4.7,
        reviews: 98,
        stock: 5,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        badge: "",
        featured: false,
        latest: true,
        bestSeller: false,
        description: "Meet the new generation Nova-V. Complete with a stunning 6.5-inch 120Hz display, a triple-lens pro camera system with night vision capabilities, and blazing fast 5G performance.",
        specifications: {
            "Processor": "Octa-Core Octane 9X",
            "RAM": "8 GB",
            "Storage": "128 GB NVMe",
            "Main Camera": "50MP + 12MP + 10MP",
            "Battery Capacity": "4800 mAh"
        },
        colors: ["#1e293b", "#ec4899", "#10b981"],
        sizes: []
    },
    {
        id: "e4",
        name: "ShopSphere Sonic Blast Speaker",
        category: "Electronics",
        brand: "SonicWave",
        price: 89.99,
        discount: 20,
        rating: 4.5,
        reviews: 312,
        stock: 25,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
        badge: "20% OFF",
        featured: false,
        latest: false,
        bestSeller: true,
        description: "Small size, massive sound. The Sonic Blast features 360-degree room-filling audio, extra bass passive radiators, and an IP67 waterproof design perfect for beach parties and hiking.",
        specifications: {
            "Output Power": "24W Stereo",
            "Battery Life": "Up to 24 Hours",
            "Waterproof": "IP67 Rating",
            "Weight": "480g",
            "Aux Input": "Yes"
        },
        colors: ["#ef4444", "#0f172a", "#10b981"],
        sizes: []
    },
    {
        id: "f1",
        name: "ShopSphere AeroStride Running Shoes",
        category: "Fashion",
        brand: "AeroSport",
        price: 129.99,
        discount: 25,
        rating: 4.7,
        reviews: 410,
        stock: 15,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        badge: "Trending",
        featured: true,
        latest: false,
        bestSeller: true,
        description: "Run further and faster with AeroStride. Engineered with our reactive foam responsive midsoles, breathable mesh fabrics, and high-traction rubber outsoles for exceptional grip on any surface.",
        specifications: {
            "Surface": "Road / Gym",
            "Drop": "8 mm",
            "Weight": "220g (per shoe)",
            "Cushioning": "Responsive Foam Cushion"
        },
        colors: ["#ef4444", "#3b82f6", "#ffffff"],
        sizes: ["7", "8", "9", "10", "11"]
    },
    {
        id: "f2",
        name: "ShopSphere Canvas Urban Explorer Backpack",
        category: "Fashion",
        brand: "UrbanPack",
        price: 59.99,
        discount: 10,
        rating: 4.4,
        reviews: 87,
        stock: 30,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
        badge: "",
        featured: false,
        latest: true,
        bestSeller: false,
        description: "Your daily companion for work, school, or weekend travel. Crafted from durable water-resistant canvas, it features a padded 15.6-inch laptop compartment and multiple organizer pockets.",
        specifications: {
            "Material": "Heavy-Duty Canvas, Genuine Leather Trim",
            "Capacity": "22 Liters",
            "Laptop Compartment": "Fits up to 15.6 inches",
            "Weight": "650g"
        },
        colors: ["#78350f", "#334155", "#064e3b"],
        sizes: ["Standard"]
    },
    {
        id: "f3",
        name: "Vintage Denim Casual Jacket",
        category: "Fashion",
        brand: "RetroThreads",
        price: 79.99,
        discount: 0,
        rating: 4.3,
        reviews: 64,
        stock: 0, // Out of stock to test UI
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
        badge: "Out of Stock",
        featured: false,
        latest: false,
        bestSeller: false,
        description: "A classic look that never goes out of style. This classic washed denim jacket features custom copper button closures, button-flap chest pockets, and comfortable side welt pockets.",
        specifications: {
            "Material": "100% Ringspun Cotton Denim",
            "Wash": "Medium Indigo Stone Wash",
            "Fit": "Regular Fit",
            "Pockets": "4 Pocket Design"
        },
        colors: ["#3b82f6", "#1e3a8a"],
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "h1",
        name: "ShopSphere Ergonomic Office Chair",
        category: "Home & Living",
        brand: "ErgoSeat",
        price: 349.99,
        discount: 30,
        rating: 4.8,
        reviews: 154,
        stock: 6,
        image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=600&q=80",
        badge: "Best Seller",
        featured: true,
        latest: false,
        bestSeller: true,
        description: "Upgrade your work-from-home posture. Features adjustable lumbar support, 3D armrests, full recline lock, and custom breathable mesh backing to keep you cool and focused all day long.",
        specifications: {
            "Material": "Nylon Mesh, Aluminum Base",
            "Weight Capacity": "300 lbs",
            "Recline Range": "90 - 135 Degrees",
            "Adjustable Armrests": "Yes, 3D adjustable",
            "Certification": "BIFMA Certified"
        },
        colors: ["#0f172a", "#64748b"],
        sizes: []
    },
    {
        id: "h2",
        name: "ShopSphere Ceramic Minimalist Coffee Mug",
        category: "Home & Living",
        brand: "ClayCraft",
        price: 18.99,
        discount: 0,
        rating: 4.2,
        reviews: 215,
        stock: 50,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        badge: "",
        featured: false,
        latest: false,
        bestSeller: false,
        description: "Handcrafted speckled ceramic coffee mug. Designed with a wide ergonomic handle, double-walled bottom insulation, and a modern clean silhouette to elevate your daily coffee ritual.",
        specifications: {
            "Material": "Stoneware Ceramic",
            "Capacity": "14 oz / 415 ml",
            "Dishwasher Safe": "Yes",
            "Microwave Safe": "Yes"
        },
        colors: ["#f8fafc", "#f3e8ff", "#fed7aa"],
        sizes: []
    },
    {
        id: "h3",
        name: "ShopSphere Smart LED Bulb (WiFi)",
        category: "Home & Living",
        brand: "LumenHome",
        price: 24.99,
        discount: 15,
        rating: 4.5,
        reviews: 132,
        stock: 40,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=600&q=80",
        badge: "Smart Home",
        featured: false,
        latest: true,
        bestSeller: false,
        description: "Instantly set the mood in your smart home. Control this dimmable RGB+CCT LED bulb with your smartphone or voice using Alexa & Google Assistant. No external hub required.",
        specifications: {
            "Luminous Flux": "800 Lumens (60W Equiv.)",
            "Color Temp": "2700K - 6500K + RGB (16M Colors)",
            "Wattage": "9 Watts",
            "Lifespan": "25,000 Hours",
            "Wireless Protocol": "Wi-Fi 2.4GHz"
        },
        colors: ["#ffffff"],
        sizes: []
    },
    {
        id: "ft1",
        name: "ShopSphere Non-Slip Eco Yoga Mat",
        category: "Fitness & Outdoors",
        brand: "ZenPower",
        price: 49.99,
        discount: 10,
        rating: 4.6,
        reviews: 120,
        stock: 18,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80",
        badge: "",
        featured: false,
        latest: false,
        bestSeller: false,
        description: "Perfect cushioning for your daily yoga, pilates, or floor exercises. Crafted from premium eco-friendly TPE materials, featuring a dual-sided anti-slip texture and carrying strap.",
        specifications: {
            "Material": "Eco-Friendly TPE",
            "Dimensions": "72 x 24 inches / 183 x 61 cm",
            "Thickness": "6 mm",
            "Weight": "850g",
            "Carrying Strap Included": "Yes"
        },
        colors: ["#a855f7", "#10b981", "#ec4899"],
        sizes: []
    },
    {
        id: "ft2",
        name: "Stainless Steel Insulated Water Bottle",
        category: "Fitness & Outdoors",
        brand: "HydroSphere",
        price: 29.99,
        discount: 0,
        rating: 4.8,
        reviews: 432,
        stock: 35,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
        badge: "Eco-Friendly",
        featured: true,
        latest: false,
        bestSeller: true,
        description: "Keep your drinks ice cold for up to 24 hours or hot for 12 hours. Constructed with premium food-grade 18/8 stainless steel, featuring double-walled vacuum insulation and a leak-proof straw cap.",
        specifications: {
            "Material": "18/8 Pro-Grade Stainless Steel",
            "Capacity": "32 oz / 950 ml",
            "BPA Free": "Yes",
            "Insulation": "Double-Wall Vacuum Insulation"
        },
        colors: ["#3b82f6", "#0f172a", "#ec4899"],
        sizes: []
    },
    {
        id: "ft3",
        name: "ShopSphere Adjustable Dumbbell Set (Pair)",
        category: "Fitness & Outdoors",
        brand: "PowerIron",
        price: 299.99,
        discount: 20,
        rating: 4.7,
        reviews: 94,
        stock: 6,
        image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=600&q=80",
        badge: "Home Gym",
        featured: true,
        latest: true,
        bestSeller: false,
        description: "Ditch the clutter and get a full home gym experience in one pair of dumbbells. Adjust weights seamlessly from 5 lbs to 52.5 lbs each with a simple dial turn. Ergonomic textured grip.",
        specifications: {
            "Weight Range": "5 to 52.5 lbs (2.3 to 24 kg) per dumbbell",
            "Weight Settings": "15 distinct selections",
            "Grip Type": "Chrome Steel Textured Grip",
            "Included Accessories": "Dumbbell Trays"
        },
        colors: ["#0f172a"],
        sizes: []
    }
];

// Helper Functions to interact with Products database
function getProductById(id) {
    return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(category) {
    if (!category || category.toLowerCase() === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

function searchProducts(query) {
    if (!query) return [];
    const q = query.toLowerCase().trim();
    return PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    );
}

function getRelatedProducts(productId, limit = 4) {
    const product = getProductById(productId);
    if (!product) return [];
    return PRODUCTS
        .filter(p => p.id !== productId && p.category === product.category)
        .slice(0, limit);
}
