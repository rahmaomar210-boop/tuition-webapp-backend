//Imports express and creates app 
const express = require("express");
const app = express();

require("dotenv").config({ path: "./config.env" });

// MongoDB Atlas driver
const { MongoClient } = require("mongodb");


// Builds connection string from config.env file
const uri =
    process.env.MONGODB_PREFIX +
    process.env.MONGODB_USERNAME +
    ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

// Creates mongodb client
const client = new MongoClient(uri);


// Connect to MongoDB
async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You are successfully connected to MongoDB!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}

// Starts the connection
connectToMongoDB();

// Logger middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


// Reading the lesson data from mongodb collection

const db = client.db("tuition_web_app");

app.get("/lessons", async (req, res) => {

    let collection = db.collection("lessons");

    let results = await collection.find({}).toArray();

    res.send(results);

});

// Starts express server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
