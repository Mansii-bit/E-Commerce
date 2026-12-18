import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./model/UserModel.js";
import Product from "./model/productModel.js";
import Order from "./model/orderModel.js";

dotenv.config();

const sampleProducts = [
    {
        name: "Wireless Noise-Cancelling Headphones",
        description: "Over-ear Bluetooth 5.3 headphones with active noise cancellation and 30-hour battery life.",
        price: 149.99,
        category: "Electronics",
        stock: 25,
        imageURL: "https://picsum.photos/seed/headphones/600/600",
        rating: 4.6,
        numReviews: 42
    },
    {
        name: "Minimalist Mechanical Keyboard",
        description: "Compact 75% wireless mechanical keyboard with tactile switches and RGB backlight.",
        price: 89.99,
        category: "Electronics",
        stock: 18,
        imageURL: "https://picsum.photos/seed/keyboard/600/600",
        rating: 4.8,
        numReviews: 31
    },
    {
        name: "Classic Cotton Oversized Hoodie",
        description: "Heavyweight 100% organic cotton fleece hoodie built for everyday comfort.",
        price: 49.99,
        category: "Fashion",
        stock: 50,
        imageURL: "https://picsum.photos/seed/hoodie/600/600",
        rating: 4.4,
        numReviews: 19
    },
    {
        name: "Running Sneakers Pro",
        description: "Lightweight breathable mesh running shoes with cushioned EVA midsole.",
        price: 79.5,
        category: "Fashion",
        stock: 32,
        imageURL: "https://picsum.photos/seed/sneakers/600/600",
        rating: 4.5,
        numReviews: 27
    },
    {
        name: "Insulated Stainless Steel Bottle",
        description: "Double-wall vacuum insulated 1L water bottle that keeps drinks cold for 24 hours.",
        price: 24.99,
        category: "Home & Kitchen",
        stock: 75,
        imageURL: "https://picsum.photos/seed/bottle/600/600",
        rating: 4.7,
        numReviews: 54
    },
    {
        name: "Ceramic Pour-Over Coffee Maker",
        description: "Handcrafted ceramic dripper and glass carafe set for clean specialty coffee brewing.",
        price: 38.0,
        category: "Home & Kitchen",
        stock: 20,
        imageURL: "https://picsum.photos/seed/coffeemaker/600/600",
        rating: 4.9,
        numReviews: 16
    },
    {
        name: "Everyday Leather Backpack",
        description: "Water-resistant commuter backpack with padded 16-inch laptop compartment.",
        price: 115.0,
        category: "Accessories",
        stock: 14,
        imageURL: "https://picsum.photos/seed/backpack/600/600",
        rating: 4.3,
        numReviews: 12
    },
    {
        name: "Non-Slip Yoga Mat",
        description: "6mm high-density eco-friendly TPE mat with alignment lines and carrying strap.",
        price: 34.99,
        category: "Sports",
        stock: 40,
        imageURL: "https://picsum.photos/seed/yogamat/600/600",
        rating: 4.5,
        numReviews: 22
    }
];

async function getSampleUsers() {
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash("Admin@123", salt);
    const userPassword = await bcrypt.hash("User@123", salt);

    return [
        {
            name: "Admin User",
            email: "admin@spree.com",
            password: adminPassword,
            role: "admin",
            verified: true
        },
        {
            name: "Aarav Sharma",
            email: "aarav@example.com",
            password: userPassword,
            role: "user",
            verified: true
        },
        {
            name: "Priya Verma",
            email: "priya@example.com",
            password: userPassword,
            role: "user",
            verified: true
        }
    ];
}

function buildSampleOrders(users, products) {
    const customerOne = users.find((u) => u.email === "aarav@example.com");
    const customerTwo = users.find((u) => u.email === "priya@example.com");

    const calcTotal = (items) =>
        Number(
            items
                .reduce((sum, item) => sum + item.product.price * item.quantity, 0)
                .toFixed(2)
        );

    const orderOneItems = [
        { product: products[0], quantity: 1 },
        { product: products[4], quantity: 2 }
    ];
    const orderTwoItems = [
        { product: products[2], quantity: 1 },
        { product: products[3], quantity: 1 }
    ];
    const orderThreeItems = [
        { product: products[1], quantity: 1 },
        { product: products[6], quantity: 1 }
    ];

    return [
        {
            user: customerOne._id,
            products: orderOneItems.map((i) => ({
                product: i.product._id,
                quantity: i.quantity
            })),
            totalAmount: calcTotal(orderOneItems),
            address: {
                fullName: "Aarav Sharma",
                street: "221B MG Road",
                city: "Bengaluru",
                postalCode: "560001",
                country: "India"
            },
            paymentId: "pay_seed_1001",
            status: "delivered"
        },
        {
            user: customerTwo._id,
            products: orderTwoItems.map((i) => ({
                product: i.product._id,
                quantity: i.quantity
            })),
            totalAmount: calcTotal(orderTwoItems),
            address: {
                fullName: "Priya Verma",
                street: "48 Park Street",
                city: "Kolkata",
                postalCode: "700016",
                country: "India"
            },
            paymentId: "pay_seed_1002",
            status: "shipped"
        },
        {
            user: customerOne._id,
            products: orderThreeItems.map((i) => ({
                product: i.product._id,
                quantity: i.quantity
            })),
            totalAmount: calcTotal(orderThreeItems),
            address: {
                fullName: "Aarav Sharma",
                street: "221B MG Road",
                city: "Bengaluru",
                postalCode: "560001",
                country: "India"
            },
            paymentId: "pay_seed_1003",
            status: "pending"
        }
    ];
}

async function findOrCreate(Model, filter, data) {
    const existing = await Model.findOne(filter);
    if (existing) return existing;
    return Model.create(data);
}

async function seedDatabase() {
    const shouldReset = process.argv.includes("--reset");

    await connectDB();
    if (mongoose.connection.readyState !== 1) {
        console.error("Aborting seed: failed to connect to MongoDB.");
        process.exit(1);
    }

    try {
        if (shouldReset) {
            await Order.deleteMany({});
            await Product.deleteMany({});
            await User.deleteMany({});
            console.log("Cleared existing users, products, and orders.");
        }

        const sampleUsers = await getSampleUsers();
        const seededUsers = [];
        for (const userData of sampleUsers) {
            const user = await findOrCreate(User, { email: userData.email }, userData);
            seededUsers.push(user);
        }
        console.log(`Users ready: ${seededUsers.length}`);

        const seededProducts = [];
        for (const productData of sampleProducts) {
            const product = await findOrCreate(Product, { name: productData.name }, productData);
            seededProducts.push(product);
        }
        console.log(`Products ready: ${seededProducts.length}`);

        const existingOrdersCount = await Order.countDocuments();
        if (existingOrdersCount === 0) {
            const sampleOrders = buildSampleOrders(seededUsers, seededProducts);
            const insertedOrders = await Order.insertMany(sampleOrders);
            console.log(`Orders created: ${insertedOrders.length}`);
        } else {
            console.log(`Skipped orders: ${existingOrdersCount} order(s) already exist. Use --reset to recreate.`);
        }

        console.log("Database seeding complete.");
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
}

seedDatabase();
