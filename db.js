
const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";

const client = new MongoClient(uri);

async function connectToDatabase() {
  try {
    await client.connect();

    console.log("Connected to MongoDB successfully");

    const db = client.db("giftlink");

    return db;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
}

module.exports = {
  connectToDatabase,
  client
};
