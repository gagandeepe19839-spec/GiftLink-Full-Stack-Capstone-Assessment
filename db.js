const { MongoClient } = require('mongodb');
require('dotenv').config();

const url = process.env.MONGO_URL;
let dbInstance = null;

async function connectToDatabase() {
  if (dbInstance) {
    return dbInstance;
  }

  const client = new MongoClient(url);
  await client.connect();
  dbInstance = client.db('giftdb');
  return dbInstance;
}

module.exports = connectToDatabase;
