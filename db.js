const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

async function connectToDatabase() {
    await client.connect();
    console.log("Connected to MongoDB successfully");
    return client.db("giftlink");
}

module.exports = { connectToDatabase, client };
