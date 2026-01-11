const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database file
const DB_FILE = './data.json';

// Initialize database
function initializeDatabase() {
    if (!fs.existsSync(DB_FILE)) {
        const sampleData = {
            users: [
                {
                    id: "user_1",
                    name: "John Doe",
                    username: "johndoe",
                    email: "john@example.com",
                    password: "password123",
                    preferences: { cuisine: "all", price: "all" },
                    role: "user",
                    created_at: new Date().toISOString(),
                    last_login: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: "admin_001",
                    name: "Administrator",
                    username: "admin",
                    email: "admin@forktrail.com",
                    password: "admin123",
                    preferences: { cuisine: "all", price: "all" },
                    role: "admin",
                    created_at: new Date().toISOString(),
                    last_login: new Date().toISOString(),
                    is_active: true
                }
            ],
            restaurants: [
                {
                    id: 1,
                    name: "Carnivore Restaurant",
                    bio: "Experience authentic Kenyan nyama choma and exotic meats. Famous for our meat feast and traditional African dishes.",
                    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "kenyan",
                    price_range: "medium",
                    rating: 4.7,
                    reviews_count: 420,
                    address: "Langata Road, Nairobi",
                    phone: "+254 20 123 4567",
                    hours: "11:00 AM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Free dessert with main course", "Happy Hour 5-7pm"],
                    gallery: [
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80",
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 2,
                    name: "Artcaffe",
                    bio: "Modern coffee shop with great food and ambiance. Perfect for breakfast, lunch, or coffee meetings.",
                    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "cafe",
                    price_range: "medium",
                    rating: 4.3,
                    reviews_count: 320,
                    address: "Westlands, Nairobi",
                    phone: "+254 20 765 4321",
                    hours: "6:00 AM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Buy one get one free coffee", "Free pastry with breakfast"],
                    gallery: [
                        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 3,
                    name: "Talisman Restaurant",
                    bio: "Upscale dining with global cuisine and beautiful gardens. Romantic atmosphere perfect for special occasions.",
                    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "fine dining",
                    price_range: "high",
                    rating: 4.8,
                    reviews_count: 280,
                    address: "Karen, Nairobi",
                    phone: "+254 20 555 1234",
                    hours: "12:00 PM - 10:30 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Wine pairing menu", "Live music on weekends"],
                    gallery: [
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 4,
                    name: "Habesha Restaurant",
                    bio: "Authentic Ethiopian cuisine with traditional coffee ceremony. Experience the rich flavors of East Africa.",
                    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "ethiopian",
                    price_range: "medium",
                    rating: 4.5,
                    reviews_count: 190,
                    address: "Adams Arcade, Nairobi",
                    phone: "+254 20 444 5678",
                    hours: "10:00 AM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Traditional coffee ceremony", "Group discounts"],
                    gallery: [
                        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 5,
                    name: "Mambo Italia",
                    bio: "Authentic Italian cuisine with wood-fired pizzas and homemade pasta. Family-friendly atmosphere.",
                    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "italian",
                    price_range: "medium",
                    rating: 4.6,
                    reviews_count: 310,
                    address: "The Hub, Karen",
                    phone: "+254 20 333 8888",
                    hours: "11:00 AM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Free garlic bread with main course", "Kids eat free on Sundays"],
                    gallery: [
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 6,
                    name: "Chinese Dragon",
                    bio: "Traditional Chinese cuisine with Sichuan and Cantonese specialties. Perfect for family dinners and celebrations.",
                    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "chinese",
                    price_range: "medium",
                    rating: 4.4,
                    reviews_count: 270,
                    address: "CBD, Nairobi",
                    phone: "+254 20 222 9999",
                    hours: "10:30 AM - 10:30 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Lunch buffet special", "Free delivery within 5km"],
                    gallery: [
                        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 7,
                    name: "Java House",
                    bio: "Kenya's favorite coffee house serving great coffee, burgers, and sandwiches in a cozy atmosphere.",
                    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "cafe",
                    price_range: "medium",
                    rating: 4.2,
                    reviews_count: 380,
                    address: "Multiple Locations, Nairobi",
                    phone: "+254 20 111 2222",
                    hours: "6:30 AM - 9:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Free refill on coffee", "Breakfast special until 11am"],
                    gallery: [
                        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 8,
                    name: "Mister Singh's India",
                    bio: "Authentic North Indian cuisine with tandoori specialties and vegetarian options. Family-run since 1990.",
                    image: "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "indian",
                    price_range: "medium",
                    rating: 4.5,
                    reviews_count: 210,
                    address: "Luthuli Avenue, Nairobi",
                    phone: "+254 20 777 8888",
                    hours: "11:30 AM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Lunch buffet", "Free papadum with every order"],
                    gallery: [
                        "https://images.unsplash.com/photo-1565299585323-38174c13fae8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 9,
                    name: "Fogo Gaucho",
                    bio: "Brazilian churrascaria with all-you-can-eat meat carved tableside. Experience authentic Brazilian rodizio.",
                    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "brazilian",
                    price_range: "high",
                    rating: 4.7,
                    reviews_count: 180,
                    address: "Westlands, Nairobi",
                    phone: "+254 20 666 5555",
                    hours: "12:00 PM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Free caipirinha with dinner", "Weekend live music"],
                    gallery: [
                        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 10,
                    name: "The Arbor",
                    bio: "Modern European cuisine with farm-to-table ingredients. Romantic setting with beautiful garden views.",
                    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "fine dining",
                    price_range: "high",
                    rating: 4.8,
                    reviews_count: 150,
                    address: "Lavington, Nairobi",
                    phone: "+254 20 444 3333",
                    hours: "6:00 PM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Wine tasting evenings", "Private dining available"],
                    gallery: [
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 11,
                    name: "Mama Oliech",
                    bio: "Home of the famous fried fish with traditional Kenyan accompaniments. A Nairobi institution.",
                    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "kenyan",
                    price_range: "low",
                    rating: 4.4,
                    reviews_count: 290,
                    address: "Hurlingham, Nairobi",
                    phone: "+254 20 333 4444",
                    hours: "10:00 AM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Free traditional vegetables with fish", "Family portions available"],
                    gallery: [
                        "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 12,
                    name: "About Thyme",
                    bio: "Mediterranean-inspired cuisine with fresh ingredients and creative cocktails. Perfect for date nights.",
                    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "mediterranean",
                    price_range: "medium",
                    rating: 4.6,
                    reviews_count: 230,
                    address: "Westlands, Nairobi",
                    phone: "+254 20 222 1111",
                    hours: "11:00 AM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Happy hour 5-7pm", "Live jazz on Fridays"],
                    gallery: [
                        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 13,
                    name: "Harvest Restaurant",
                    bio: "Farm-to-table dining experience with seasonal menus and organic ingredients. Sustainable and delicious.",
                    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "contemporary",
                    price_range: "high",
                    rating: 4.7,
                    reviews_count: 170,
                    address: "Karen, Nairobi",
                    phone: "+254 20 555 6666",
                    hours: "12:00 PM - 10:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Seasonal tasting menu", "Wine pairing available"],
                    gallery: [
                        "https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 14,
                    name: "Urban Burger",
                    bio: "Gourmet burgers with creative toppings and hand-cut fries. Casual dining with craft beers.",
                    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "american",
                    price_range: "medium",
                    rating: 4.3,
                    reviews_count: 340,
                    address: "Kilimani, Nairobi",
                    phone: "+254 20 777 9999",
                    hours: "11:00 AM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Buy one get one free on Tuesdays", "Student discount"],
                    gallery: [
                        "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 15,
                    name: "Zen Garden",
                    bio: "Authentic Japanese cuisine including sushi, sashimi, and teppanyaki. Traditional atmosphere.",
                    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "japanese",
                    price_range: "high",
                    rating: 4.8,
                    reviews_count: 190,
                    address: "Parklands, Nairobi",
                    phone: "+254 20 888 7777",
                    hours: "12:00 PM - 10:30 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Sushi happy hour", "Teppanyaki table booking"],
                    gallery: [
                        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 16,
                    name: "The Alchemist",
                    bio: "Trendy bar and restaurant with creative cocktails, live music, and diverse food menu. Social hotspot.",
                    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "bar",
                    price_range: "medium",
                    rating: 4.5,
                    reviews_count: 410,
                    address: "Westlands, Nairobi",
                    phone: "+254 20 999 0000",
                    hours: "4:00 PM - 2:00 AM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Live music nightly", "Cocktail masterclasses"],
                    gallery: [
                        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 17,
                    name: "Le Palanka",
                    bio: "French-inspired cuisine with African influences. Elegant dining with extensive wine selection.",
                    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "french",
                    price_range: "high",
                    rating: 4.7,
                    reviews_count: 160,
                    address: "Karen, Nairobi",
                    phone: "+254 20 444 8888",
                    hours: "6:00 PM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Wine Wednesday specials", "Private chef experiences"],
                    gallery: [
                        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                },
                {
                    id: 18,
                    name: "Nyama Mama",
                    bio: "Modern take on Kenyan street food with vibrant atmosphere and creative cocktails. Fun and flavorful.",
                    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
                    cuisine: "kenyan",
                    price_range: "medium",
                    rating: 4.4,
                    reviews_count: 270,
                    address: "Delta Towers, Westlands",
                    phone: "+254 20 333 7777",
                    hours: "11:00 AM - 11:00 PM",
                    menu_images: [
                        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    offers: ["Traditional Thursday specials", "Signature cocktail flights"],
                    gallery: [
                        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                    ],
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString(),
                    is_active: true
                }
            ],
            userLists: {
                "user_1": [1, 3, 5, 7, 9]
            },
            userActivity: [],
            reviews: [],
            bookings: []
        };

        saveData(sampleData);
        console.log("✅ Database initialized with sample data");
    }
}

// Read data from file
function readData() {
    try {
        if (!fs.existsSync(DB_FILE)) {
            initializeDatabase();
        }
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.log("❌ Error reading database:", error.message);
        return { users: [], restaurants: [], userLists: {}, userActivity: [], reviews: [], bookings: [] };
    }
}

// Save data to file
function saveData(data) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.log("❌ Error saving database:", error.message);
        return false;
    }
}

// Initialize database
initializeDatabase();

// ==================== API ROUTES ====================

// Test route
app.get('/api/test', (req, res) => {
    res.json({
        message: "✅ Server is working perfectly!",
        timestamp: new Date().toISOString(),
        status: "OK"
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        server: 'Running',
        database: 'Connected',
        timestamp: new Date().toISOString()
    });
});

// User registration
app.post('/api/auth/register', (req, res) => {
    console.log("📝 Registration attempt:", req.body);

    const { name, username, email, password, role = 'user', restaurantId = null } = req.body;

    if (!name || !username || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const data = readData();

    // Check if user exists
    const existingUser = data.users.find(user => user.username === username || user.email === email);
    if (existingUser) {
        return res.status(400).json({ error: "Username or email already exists" });
    }

    // Create new user
    const newUser = {
        id: 'user_' + Date.now(),
        name,
        username,
        email,
        password,
        preferences: { cuisine: "all", price: "all" },
        role,
        restaurantId,
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString(),
        is_active: true
    };

    data.users.push(newUser);
    saveData(data);

    console.log("✅ New user registered:", username);

    // Remove password from response
    const { password: _, ...userResponse } = newUser;
    res.json({
        message: "Registration successful!",
        user: userResponse
    });
});

// User login
app.post('/api/auth/login', (req, res) => {
    console.log("🔐 Login attempt:", req.body);

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }

    const data = readData();

    console.log("📊 Looking for user:", username);

    const user = data.users.find(u =>
        (u.username === username || u.email === username) &&
        u.password === password &&
        u.is_active
    );

    if (!user) {
        console.log("❌ Login failed for:", username);
        return res.status(400).json({ error: "Invalid username or password" });
    }

    console.log("✅ Login successful:", user.username, "Role:", user.role);

    // Update last login
    user.last_login = new Date().toISOString();
    saveData(data);

    // Remove password from response
    const { password: _, ...userResponse } = user;

    res.json({
        user: userResponse,
        isAdmin: user.role === 'admin',
        isRestaurant: user.role === 'restaurant'
    });
});

// Restaurant login
app.post('/api/auth/restaurant-login', (req, res) => {
    console.log("🏪 Restaurant login attempt:", req.body);

    const { restaurantName, password } = req.body;

    if (!restaurantName || !password) {
        return res.status(400).json({ error: "Restaurant name and password are required" });
    }

    const data = readData();

    // Find restaurant by name
    const restaurant = data.restaurants.find(r =>
        r.name.toLowerCase() === restaurantName.toLowerCase() &&
        r.is_active !== false
    );

    if (!restaurant) {
        console.log("❌ Restaurant not found:", restaurantName);
        return res.status(400).json({ error: "Restaurant not found" });
    }

    // Check password (all restaurants use same password for testing)
    if (password !== 'restaurant12') {
        console.log("❌ Invalid password for restaurant:", restaurantName);
        return res.status(400).json({ error: "Invalid password" });
    }

    // Check if restaurant user exists, if not create one
    let restaurantUser = data.users.find(u => u.restaurantId === restaurant.id && u.role === 'restaurant');

    if (!restaurantUser) {
        restaurantUser = {
            id: 'restaurant_' + restaurant.id,
            name: restaurant.name + ' Manager',
            username: restaurant.name.toLowerCase().replace(/\s+/g, ''),
            email: `${restaurant.name.toLowerCase().replace(/\s+/g, '')}@restaurant.com`,
            password: 'restaurant12',
            preferences: { cuisine: "all", price: "all" },
            role: 'restaurant',
            restaurantId: restaurant.id,
            created_at: new Date().toISOString(),
            last_login: new Date().toISOString(),
            is_active: true
        };
        data.users.push(restaurantUser);
        saveData(data);
    } else {
        // Update last login
        restaurantUser.last_login = new Date().toISOString();
        saveData(data);
    }

    console.log("✅ Restaurant login successful:", restaurant.name);

    // Remove password from response
    const { password: _, ...userResponse } = restaurantUser;

    res.json({
        user: userResponse,
        isAdmin: false,
        isRestaurant: true
    });
});

// Get all users
app.get('/api/users', (req, res) => {
    const data = readData();
    const users = data.users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    });
    res.json(users);
});

// Get all restaurants
app.get('/api/restaurants', (req, res) => {
    const { cuisine, search } = req.query;
    const data = readData();

    let restaurants = data.restaurants.filter(r => r.is_active !== false);

    if (cuisine && cuisine !== 'all') {
        restaurants = restaurants.filter(r => r.cuisine === cuisine);
    }

    if (search) {
        const searchTerm = search.toLowerCase();
        restaurants = restaurants.filter(r =>
            r.name.toLowerCase().includes(searchTerm) ||
            r.bio.toLowerCase().includes(searchTerm) ||
            r.cuisine.toLowerCase().includes(searchTerm)
        );
    }

    res.json(restaurants);
});

// Get single restaurant
app.get('/api/restaurants/:id', (req, res) => {
    const { id } = req.params;
    const data = readData();

    const restaurant = data.restaurants.find(r => r.id == id && r.is_active !== false);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    res.json(restaurant);
});

// Add restaurant
app.post('/api/restaurants', (req, res) => {
    const { name, cuisine, price_range, bio, rating, address, phone, hours, image, menu_images, gallery } = req.body;

    if (!name || !cuisine || !price_range) {
        return res.status(400).json({ error: "Name, cuisine, and price range are required" });
    }

    const data = readData();

    const newRestaurant = {
        id: data.restaurants.length > 0 ? Math.max(...data.restaurants.map(r => r.id)) + 1 : 1,
        name,
        cuisine,
        price_range,
        bio: bio || "Great food and atmosphere",
        rating: parseFloat(rating) || 4.0,
        reviews_count: 0,
        address: address || "Nairobi, Kenya",
        phone: phone || "+254 700 000000",
        hours: hours || "9:00 AM - 10:00 PM",
        image: image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
        menu_images: menu_images || [],
        gallery: gallery || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_active: true
    };

    data.restaurants.push(newRestaurant);
    saveData(data);

    res.json({ message: "Restaurant added successfully!", restaurant: newRestaurant });
});

// Update restaurant
app.put('/api/restaurants/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const data = readData();

    const restaurantIndex = data.restaurants.findIndex(r => r.id == id);
    if (restaurantIndex === -1) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    data.restaurants[restaurantIndex] = {
        ...data.restaurants[restaurantIndex],
        ...updates,
        updated_at: new Date().toISOString()
    };

    saveData(data);
    res.json({ message: "Restaurant updated successfully!", restaurant: data.restaurants[restaurantIndex] });
});

// Delete restaurant
app.delete('/api/restaurants/:id', (req, res) => {
    const { id } = req.params;
    const data = readData();

    const restaurantIndex = data.restaurants.findIndex(r => r.id == id);
    if (restaurantIndex === -1) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    data.restaurants[restaurantIndex].is_active = false;
    saveData(data);

    res.json({ message: "Restaurant deleted successfully!" });
});

// User favorites
app.get('/api/user/:userId/favorites', (req, res) => {
    const { userId } = req.params;
    const data = readData();

    const favoriteIds = data.userLists[userId] || [];
    const favorites = data.restaurants.filter(r => favoriteIds.includes(r.id) && r.is_active !== false);

    res.json(favorites);
});

app.post('/api/user/:userId/favorites/:restaurantId', (req, res) => {
    const { userId, restaurantId } = req.params;
    const data = readData();

    if (!data.userLists[userId]) {
        data.userLists[userId] = [];
    }

    const restaurantIdNum = parseInt(restaurantId);
    if (!data.userLists[userId].includes(restaurantIdNum)) {
        data.userLists[userId].push(restaurantIdNum);
        saveData(data);
        res.json({ message: "Added to favorites!", added: true });
    } else {
        res.json({ message: "Already in favorites", added: false });
    }
});

app.delete('/api/user/:userId/favorites/:restaurantId', (req, res) => {
    const { userId, restaurantId } = req.params;
    const data = readData();

    if (data.userLists[userId]) {
        data.userLists[userId] = data.userLists[userId].filter(id => id != restaurantId);
        saveData(data);
        res.json({ message: "Removed from favorites", removed: true });
    } else {
        res.json({ message: "Not in favorites", removed: false });
    }
});

// User preferences
app.put('/api/user/:userId/preferences', (req, res) => {
    const { userId } = req.params;
    const { preferences } = req.body;
    const data = readData();

    const userIndex = data.users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    data.users[userIndex].preferences = preferences;
    saveData(data);

    res.json({ message: "Preferences updated successfully!" });
});

// Booking system
app.get('/api/bookings', (req, res) => {
    const data = readData();
    res.json(data.bookings || []);
});

app.get('/api/bookings/user/:userId', (req, res) => {
    const { userId } = req.params;
    const data = readData();

    const userBookings = (data.bookings || []).filter(booking => booking.userId === userId);
    res.json(userBookings);
});

app.get('/api/bookings/restaurant/:restaurantId', (req, res) => {
    const { restaurantId } = req.params;
    const data = readData();

    const restaurantBookings = (data.bookings || []).filter(booking => booking.restaurantId == restaurantId);
    res.json(restaurantBookings);
});

// NEW: Get restaurant bookings by date
app.get('/api/bookings/restaurant/:restaurantId/date/:date', (req, res) => {
    const { restaurantId, date } = req.params;
    const data = readData();

    // Validate date format
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ error: "Invalid date format. Use YYYY-MM-DD" });
    }

    const restaurantBookings = (data.bookings || []).filter(booking => 
        booking.restaurantId == restaurantId && 
        booking.date === date
    );

    // Get user details for each booking
    const bookingsWithUserDetails = restaurantBookings.map(booking => {
        const user = data.users.find(u => u.id === booking.userId);
        const restaurant = data.restaurants.find(r => r.id == booking.restaurantId);
        
        return {
            ...booking,
            userName: user ? user.name : 'Unknown User',
            userEmail: user ? user.email : 'N/A',
            restaurantName: restaurant ? restaurant.name : 'Unknown Restaurant'
        };
    });

    res.json({
        date,
        totalBookings: bookingsWithUserDetails.length,
        bookings: bookingsWithUserDetails
    });
});

app.post('/api/bookings', (req, res) => {
    const { userId, restaurantId, date, time, guests, notes, status, depositAmount } = req.body;

    if (!userId || !restaurantId || !date || !time || !guests) {
        return res.status(400).json({ error: "Missing required booking fields" });
    }

    const data = readData();

    if (!data.bookings) {
        data.bookings = [];
    }

    const newBooking = {
        id: data.bookings.length > 0 ? Math.max(...data.bookings.map(b => b.id)) + 1 : 1,
        userId,
        restaurantId: parseInt(restaurantId),
        date,
        time,
        guests: parseInt(guests),
        notes: notes || '',
        status: status || 'pending',
        depositAmount: depositAmount || 500,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    };

    data.bookings.push(newBooking);
    saveData(data);

    res.json({ message: "Booking created successfully!", booking: newBooking });
});

app.put('/api/bookings/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const data = readData();

    const bookingIndex = data.bookings.findIndex(b => b.id == id);
    if (bookingIndex === -1) {
        return res.status(404).json({ error: "Booking not found" });
    }

    data.bookings[bookingIndex].status = status;
    data.bookings[bookingIndex].updated_at = new Date().toISOString();
    saveData(data);

    res.json({ message: "Booking updated successfully!", booking: data.bookings[bookingIndex] });
});

app.delete('/api/bookings/:id', (req, res) => {
    const { id } = req.params;
    const data = readData();

    const bookingIndex = data.bookings.findIndex(b => b.id == id);
    if (bookingIndex === -1) {
        return res.status(404).json({ error: "Booking not found" });
    }

    data.bookings.splice(bookingIndex, 1);
    saveData(data);

    res.json({ message: "Booking deleted successfully!" });
});

// Payment system
app.post('/api/bookings/:id/payment', (req, res) => {
    const { id } = req.params;
    const { mpesaCode } = req.body;
    const data = readData();

    const bookingIndex = data.bookings.findIndex(b => b.id == id);
    if (bookingIndex === -1) {
        return res.status(404).json({ error: "Booking not found" });
    }

    if (!mpesaCode) {
        return res.status(400).json({ error: "M-Pesa code is required" });
    }

    // Store M-Pesa code with booking
    data.bookings[bookingIndex].mpesaCode = mpesaCode;
    data.bookings[bookingIndex].updated_at = new Date().toISOString();
    saveData(data);

    res.json({ message: "Payment submitted successfully! Restaurant will confirm your booking." });
});

app.post('/api/bookings/:id/confirm-payment', (req, res) => {
    const { id } = req.params;
    const data = readData();

    const bookingIndex = data.bookings.findIndex(b => b.id == id);
    if (bookingIndex === -1) {
        return res.status(404).json({ error: "Booking not found" });
    }

    // Confirm booking and mark payment as confirmed
    data.bookings[bookingIndex].status = 'confirmed';
    data.bookings[bookingIndex].paymentConfirmed = true;
    data.bookings[bookingIndex].updated_at = new Date().toISOString();
    saveData(data);

    res.json({ message: "Payment confirmed and booking is now confirmed!" });
});

// Restaurant table management
app.get('/api/restaurants/:id/tables', (req, res) => {
    const { id } = req.params;
    const data = readData();

    const restaurant = data.restaurants.find(r => r.id == id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    // Get bookings for this restaurant
    const restaurantBookings = (data.bookings || []).filter(b => b.restaurantId == id && b.status === 'confirmed');

    // Calculate table statistics (simplified for demo)
    const totalTables = 20;
    const bookedTables = Math.min(totalTables, restaurantBookings.length);
    const availableTables = totalTables - bookedTables;
    const overbookedTables = Math.max(0, restaurantBookings.length - totalTables);

    // Calculate revenue (simplified for demo)
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = restaurantBookings.filter(b => b.date === today);
    const weekBookings = restaurantBookings.filter(b => {
        const bookingDate = new Date(b.date);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return bookingDate >= weekAgo;
    });
    const monthBookings = restaurantBookings.filter(b => {
        const bookingDate = new Date(b.date);
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return bookingDate >= monthAgo;
    });

    const tableData = {
        total: totalTables,
        available: availableTables,
        booked: bookedTables,
        overbooked: overbookedTables,
        maxCapacity: 80,
        currentReservations: restaurantBookings.reduce((sum, b) => sum + b.guests, 0),
        availableCapacity: 80 - restaurantBookings.reduce((sum, b) => sum + b.guests, 0),
        todayRevenue: todayBookings.length * 500,
        weekRevenue: weekBookings.length * 500,
        monthRevenue: monthBookings.length * 500
    };

    res.json(tableData);
});

// Reports
app.get('/api/reports/overview', (req, res) => {
    const data = readData();

    const totalUsers = data.users.length;
    const totalRestaurants = data.restaurants.filter(r => r.is_active !== false).length;
    const totalBookings = (data.bookings || []).length;

    let totalFavorites = 0;
    Object.values(data.userLists || {}).forEach(favs => {
        totalFavorites += favs.length;
    });

    // Cuisine distribution
    const cuisineStats = {};
    data.restaurants.forEach(r => {
        if (r.is_active !== false) {
            cuisineStats[r.cuisine] = (cuisineStats[r.cuisine] || 0) + 1;
        }
    });

    // Popular restaurants (by favorites)
    const restaurantPopularity = {};
    Object.values(data.userLists || {}).forEach(favs => {
        favs.forEach(restId => {
            restaurantPopularity[restId] = (restaurantPopularity[restId] || 0) + 1;
        });
    });

    // Restaurant booking counts
    const restaurantBookings = {};
    (data.bookings || []).forEach(booking => {
        restaurantBookings[booking.restaurantId] = (restaurantBookings[booking.restaurantId] || 0) + 1;
    });

    const popularRestaurants = Object.entries(restaurantPopularity)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([id, count]) => {
            const restaurant = data.restaurants.find(r => r.id == id);
            return restaurant ? {
                ...restaurant,
                favorite_count: count,
                booking_count: restaurantBookings[restaurant.id] || 0
            } : null;
        })
        .filter(Boolean);

    // Recent activity
    const recentUser = data.users.length > 0 ? data.users[data.users.length - 1].name : 'No recent users';
    const recentBooking = data.bookings.length > 0 ?
        `Booking #${data.bookings[data.bookings.length - 1].id}` : 'No recent bookings';

    // Booking trends
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = (data.bookings || []).filter(b => b.date === today).length;

    res.json({
        total_users: totalUsers,
        total_restaurants: totalRestaurants,
        total_favorites: totalFavorites,
        total_bookings: totalBookings,
        cuisine_distribution: cuisineStats,
        popular_restaurants: popularRestaurants,
        recent_user: recentUser,
        recent_booking: recentBooking,
        today_bookings: todayBookings,
        week_bookings: totalBookings,
        generated_at: new Date().toISOString()
    });
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🍴 ForkTrail Server running on http://localhost:${PORT}`);
    console.log(`📊 API available at http://localhost:${PORT}/api`);
    console.log(`👤 Sample User: johndoe / password123`);
    console.log(`👨‍💼 Admin Login: admin / admin123`);
    console.log(`🏪 Restaurant Login: Use restaurant name with password "restaurant12"`);
    console.log(`🔍 Test server: http://localhost:${PORT}/api/test`);
});