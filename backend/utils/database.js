const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DB_DIR, 'database.json');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initialize database structure
const initDB = {
  users: [],
  products: [],
  orders: [],
  favorites: [],
  payments: []
};

// Initialize database file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(initDB, null, 2));
}

// Read database
const readDB = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return initDB;
  }
};

// Write database
const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
};

// Get collection
const getCollection = (collectionName) => {
  const db = readDB();
  return db[collectionName] || [];
};

// Update collection
const updateCollection = (collectionName, data) => {
  const db = readDB();
  db[collectionName] = data;
  return writeDB(db);
};

// Find one document
const findOne = (collectionName, query) => {
  const collection = getCollection(collectionName);
  return collection.find(item => {
    return Object.keys(query).every(key => item[key] === query[key]);
  });
};

// Find many documents
const findMany = (collectionName, query = {}) => {
  const collection = getCollection(collectionName);
  
  if (Object.keys(query).length === 0) {
    return collection;
  }
  
  return collection.filter(item => {
    return Object.keys(query).every(key => item[key] === query[key]);
  });
};

// Insert one document
const insertOne = (collectionName, document) => {
  const collection = getCollection(collectionName);
  collection.push(document);
  updateCollection(collectionName, collection);
  return document;
};

// Update one document
const updateOne = (collectionName, query, updates) => {
  const collection = getCollection(collectionName);
  const index = collection.findIndex(item => {
    return Object.keys(query).every(key => item[key] === query[key]);
  });
  
  if (index !== -1) {
    collection[index] = { ...collection[index], ...updates };
    updateCollection(collectionName, collection);
    return collection[index];
  }
  
  return null;
};

// Delete one document
const deleteOne = (collectionName, query) => {
  const collection = getCollection(collectionName);
  const index = collection.findIndex(item => {
    return Object.keys(query).every(key => item[key] === query[key]);
  });
  
  if (index !== -1) {
    const deleted = collection.splice(index, 1)[0];
    updateCollection(collectionName, collection);
    return deleted;
  }
  
  return null;
};

// Delete many documents
const deleteMany = (collectionName, query) => {
  const collection = getCollection(collectionName);
  const filtered = collection.filter(item => {
    return !Object.keys(query).every(key => item[key] === query[key]);
  });
  
  const deletedCount = collection.length - filtered.length;
  updateCollection(collectionName, filtered);
  return deletedCount;
};

module.exports = {
  readDB,
  writeDB,
  getCollection,
  updateCollection,
  findOne,
  findMany,
  insertOne,
  updateOne,
  deleteOne,
  deleteMany
};
