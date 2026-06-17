const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('./utils/database');

const seedData = async () => {
  console.log('🌱 Seeding database...\n');

  try {
    // Clear existing data
    const emptyDB = {
      users: [],
      products: [],
      orders: [],
      favorites: [],
      payments: []
    };
    
    // Create users
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);
    const sellerPassword = await bcrypt.hash('seller123', 10);

    const users = [
      {
        id: uuidv4(),
        email: 'admin@skystore.com',
        password: adminPassword,
        fullName: 'Admin User',
        role: 'admin',
        phone: '+1234567890',
        address: { street: '123 Admin St', city: 'New York', state: 'NY', zip: '10001', country: 'USA' },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        email: 'user@skystore.com',
        password: userPassword,
        fullName: 'John Customer',
        role: 'customer',
        phone: '+1234567891',
        address: { street: '456 Customer Ave', city: 'Los Angeles', state: 'CA', zip: '90001', country: 'USA' },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        email: 'seller@skystore.com',
        password: sellerPassword,
        fullName: 'Jane Seller',
        role: 'seller',
        phone: '+1234567892',
        address: { street: '789 Seller Blvd', city: 'Chicago', state: 'IL', zip: '60007', country: 'USA' },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      }
    ];

    // Create products
    const sellerId = users[2].id; // Jane Seller
    const products = [
      {
        id: uuidv4(),
        title: 'Essence Mascara Lash Princess',
        description: 'The Essence Mascara Lash Princess Volume Mascara features a unique sculpted fiber brush that provides dramatic volume and length.',
        price: 9.99,
        stock: 50,
        category: 'beauty',
        thumbnail: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
        images: ['https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png'],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.5,
        reviewCount: 120,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Red Lipstick - Matte Finish',
        description: 'Long-lasting matte finish lipstick in vibrant red color. Perfect for any occasion.',
        price: 12.99,
        stock: 30,
        category: 'beauty',
        thumbnail: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.8,
        reviewCount: 89,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Powder Canister',
        description: 'The Powder Canister is a finely milled setting powder designed to set makeup and control shine.',
        price: 14.99,
        stock: 25,
        category: 'beauty',
        thumbnail: 'https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/thumbnail.png',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.2,
        reviewCount: 56,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Elegant Gold Earrings',
        description: 'Beautiful gold-plated earrings perfect for any special occasion. Hypoallergenic and nickel-free.',
        price: 69.99,
        stock: 15,
        category: 'jewelry',
        thumbnail: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.9,
        reviewCount: 234,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Gucci Bloom Luxury Perfume',
        description: 'A rich and sophisticated fragrance with floral notes of jasmine, tuberose, and Rangoon creeper.',
        price: 120.00,
        stock: 20,
        category: 'fragrance',
        thumbnail: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.7,
        reviewCount: 178,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Diamond Necklace',
        description: 'Stunning sterling silver necklace with crystal pendant. Perfect gift for loved ones.',
        price: 89.99,
        stock: 10,
        category: 'jewelry',
        thumbnail: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.6,
        reviewCount: 145,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Chanel No. 5 Perfume',
        description: 'Classic and timeless fragrance for women. An iconic scent that never goes out of style.',
        price: 135.00,
        stock: 18,
        category: 'fragrance',
        thumbnail: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.9,
        reviewCount: 312,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      },
      {
        id: uuidv4(),
        title: 'Eye Shadow Palette - 12 Colors',
        description: '12-color eye shadow palette with matte and shimmer finishes. Highly pigmented and long-lasting.',
        price: 24.99,
        stock: 40,
        category: 'beauty',
        thumbnail: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&auto=format&fit=crop',
        images: [],
        sellerId,
        sellerName: 'Jane Seller',
        quantity: 0,
        rating: 4.4,
        reviewCount: 203,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      }
    ];

    // Create sample orders
    const customerId = users[1].id; // John Customer
    const orders = [
      {
        id: uuidv4(),
        orderNumber: 'ORD-' + Date.now() + '-ABC12',
        userId: customerId,
        items: [
          {
            productId: products[0].id,
            title: products[0].title,
            price: products[0].price,
            quantity: 1
          },
          {
            productId: products[4].id,
            title: products[4].title,
            price: products[4].price,
            quantity: 1
          }
        ],
        totalAmount: products[0].price + products[4].price,
        shippingAddress: users[1].address,
        paymentMethod: 'card',
        paymentStatus: 'paid',
        status: 'delivered',
        notes: '',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
        updatedAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        orderNumber: 'ORD-' + Date.now() + '-DEF34',
        userId: customerId,
        items: [
          {
            productId: products[3].id,
            title: products[3].title,
            price: products[3].price,
            quantity: 1
          }
        ],
        totalAmount: products[3].price,
        shippingAddress: users[1].address,
        paymentMethod: 'card',
        paymentStatus: 'paid',
        status: 'delivered',
        notes: '',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        updatedAt: new Date().toISOString()
      }
    ];

    // Create sample favorites
    const favorites = [
      {
        id: uuidv4(),
        userId: customerId,
        productId: products[0].id,
        createdAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        userId: customerId,
        productId: products[4].id,
        createdAt: new Date().toISOString()
      }
    ];

    // Create sample payments
    const payments = [
      {
        id: uuidv4(),
        userId: customerId,
        orderId: orders[0].id,
        amount: orders[0].totalAmount,
        currency: 'USD',
        paymentMethod: 'card',
        status: 'completed',
        transactionId: 'TXN-' + Date.now() + '-XYZ789',
        createdAt: orders[0].createdAt,
        completedAt: orders[0].createdAt,
        updatedAt: orders[0].createdAt
      },
      {
        id: uuidv4(),
        userId: customerId,
        orderId: orders[1].id,
        amount: orders[1].totalAmount,
        currency: 'USD',
        paymentMethod: 'card',
        status: 'completed',
        transactionId: 'TXN-' + Date.now() + '-ABC123',
        createdAt: orders[1].createdAt,
        completedAt: orders[1].createdAt,
        updatedAt: orders[1].createdAt
      }
    ];

    // Write all data
    const fullDB = {
      users,
      products,
      orders,
      favorites,
      payments
    };

    db.writeDB(fullDB);

    console.log('✅ Database seeded successfully!\n');
    console.log('📊 Created:');
    console.log(`   - ${users.length} users`);
    console.log(`   - ${products.length} products`);
    console.log(`   - ${orders.length} orders`);
    console.log(`   - ${favorites.length} favorites`);
    console.log(`   - ${payments.length} payments`);
    console.log('\n🔐 Test Credentials:');
    console.log('   Admin:    admin@skystore.com / admin123');
    console.log('   Customer: user@skystore.com / user123');
    console.log('   Seller:   seller@skystore.com / seller123');
    console.log('\n✨ You can now start the server!\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed if called directly
if (require.main === module) {
  seedData().then(() => process.exit(0));
}

module.exports = seedData;
