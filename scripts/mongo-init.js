// @reloop/scripts — MongoDB initialization script for Docker development
// Runs automatically when the mongo container starts for the first time.

db = db.getSiblingDB('reloop');

// Create collections with validation
db.createCollection('users');
db.createCollection('partners');
db.createCollection('companies');
db.createCollection('pickups');
db.createCollection('wallets');
db.createCollection('transactions');
db.createCollection('eco_points');
db.createCollection('rewards');
db.createCollection('categories');
db.createCollection('pricing_rules');
db.createCollection('notifications');
db.createCollection('support_tickets');
db.createCollection('blogs');
db.createCollection('audit_logs');
db.createCollection('admin_configs');

// Seed default categories
db.categories.insertMany([
  { name: 'Paper & Cardboard', icon: 'newspaper', unit: 'kg', description: 'Newspapers, books, cardboard boxes', isActive: true, createdAt: new Date() },
  { name: 'Plastic Bottles', icon: 'bottle-water', unit: 'kg', description: 'PET and HDPE bottles', isActive: true, createdAt: new Date() },
  { name: 'Metal & Cans', icon: 'recycle', unit: 'kg', description: 'Steel, aluminium, copper', isActive: true, createdAt: new Date() },
  { name: 'Glass', icon: 'glass-water', unit: 'kg', description: 'Glass bottles and jars', isActive: true, createdAt: new Date() },
  { name: 'Electronics (E-Waste)', icon: 'computer', unit: 'piece', description: 'Phones, laptops, PCBs', isActive: true, createdAt: new Date() },
  { name: 'Tyres & Rubber', icon: 'circle', unit: 'piece', description: 'Vehicle tyres and rubber items', isActive: true, createdAt: new Date() },
  { name: 'Clothes & Textiles', icon: 'shirt', unit: 'kg', description: 'Used clothes, fabric', isActive: true, createdAt: new Date() },
  { name: 'Appliances', icon: 'microwave', unit: 'piece', description: 'Refrigerators, washing machines, ACs', isActive: true, createdAt: new Date() },
]);

// Seed admin config defaults
db.admin_configs.insertMany([
  { key: 'ECO_POINTS_PER_KG', value: 10, updatedAt: new Date() },
  { key: 'REFERRAL_BONUS_POINTS', value: 50, updatedAt: new Date() },
  { key: 'MIN_WITHDRAWAL_AMOUNT', value: 10000, updatedAt: new Date() }, // paise = ₹100
  { key: 'PLATFORM_FEE_PERCENT', value: 5, updatedAt: new Date() },
  { key: 'MAX_PICKUPS_PER_DAY_PER_PARTNER', value: 15, updatedAt: new Date() },
]);

print('✅ ReLoop MongoDB initialized successfully');
