const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function getFilePath(collection) {
  return path.join(DATA_DIR, collection + '.json');
}

function readCollection(collection) {
  const filePath = getFilePath(collection);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]');
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw || '[]');
}

function writeCollection(collection, data) {
  fs.writeFileSync(getFilePath(collection), JSON.stringify(data, null, 2));
}

function generateId() {
  return crypto.randomBytes(12).toString('hex');
}

// DB API
const db = {
  // Find all docs, optional filter function
  find(collection, filterFn) {
    const docs = readCollection(collection);
    return filterFn ? docs.filter(filterFn) : docs;
  },

  // Find one doc
  findOne(collection, filterFn) {
    const docs = readCollection(collection);
    return filterFn ? docs.find(filterFn) : docs[0] || null;
  },

  // Find by ID
  findById(collection, id) {
    const docs = readCollection(collection);
    return docs.find(d => d._id === id) || null;
  },

  // Insert one doc
  insertOne(collection, doc) {
    const docs = readCollection(collection);
    const newDoc = {
      _id: generateId(),
      ...doc,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    docs.push(newDoc);
    writeCollection(collection, docs);
    return newDoc;
  },

  // Update one doc by ID
  updateById(collection, id, updates) {
    const docs = readCollection(collection);
    const index = docs.findIndex(d => d._id === id);
    if (index === -1) return null;
    docs[index] = { ...docs[index], ...updates, updatedAt: new Date().toISOString() };
    writeCollection(collection, docs);
    return docs[index];
  },

  // Update first matching doc
  updateOne(collection, filterFn, updates) {
    const docs = readCollection(collection);
    const index = docs.findIndex(filterFn);
    if (index === -1) return null;
    docs[index] = { ...docs[index], ...updates, updatedAt: new Date().toISOString() };
    writeCollection(collection, docs);
    return docs[index];
  },

  // Upsert - update first doc or insert
  upsert(collection, filterFn, doc) {
    const docs = readCollection(collection);
    const index = docs.findIndex(filterFn);
    if (index !== -1) {
      docs[index] = { ...docs[index], ...doc, updatedAt: new Date().toISOString() };
      writeCollection(collection, docs);
      return docs[index];
    }
    return db.insertOne(collection, doc);
  },

  // Delete by ID
  deleteById(collection, id) {
    const docs = readCollection(collection);
    const index = docs.findIndex(d => d._id === id);
    if (index === -1) return false;
    docs.splice(index, 1);
    writeCollection(collection, docs);
    return true;
  },

  // Count docs
  count(collection, filterFn) {
    const docs = readCollection(collection);
    return filterFn ? docs.filter(filterFn).length : docs.length;
  },

  // Sort helper
  sort(docs, field, order = 1) {
    return [...docs].sort((a, b) => {
      if (a[field] < b[field]) return -1 * order;
      if (a[field] > b[field]) return 1 * order;
      return 0;
    });
  }
};

module.exports = db;
