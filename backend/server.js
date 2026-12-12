//Imports express and creates app 
const express = require("express");
const cors = require("cors");
var path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Static image middleware

var publicPath = path.resolve(__dirname, "images");

app.use("/images", express.static(publicPath));

app.use("/images", function (request, response) {
    response.status(404).send("Image not found!");
});


require("dotenv").config({ path: "./config.env" });

// MongoDB Atlas driver
const { MongoClient, ObjectId } = require("mongodb");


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

// POST route: adds the order to orders collection

app.post("/orders", async function (request, response) {
    var body = request.body;

    let collection = await db.collection("orders");
    let result = await collection.insertOne(body);

    response.send(result);
});

// PUT route: update lesson info in mongodb
app.put("/lessons/:_id", async function (request, response) {
    var body = request.body;
    let collection = await db.collection("lessons");
    const query = {
        _id: new ObjectId(request.params._id)

    };
    const updates = {
        $set: request.body
    };

    result = await collection.updateOne(query, updates);
    response.send(result);

});

// Challenge Task: Searching lessons by keyword

app.get("/search/:keyword", async function (request, response) {

    let collection = db.collection("lessons");

    let keyword = request.params.keyword;

    let results = await collection.find({
        $or: [
            { subject: { $regex: keyword, $options: "i" } },
            { location: { $regex: keyword, $options: "i" } },
            { price: Number(keyword) || -1 },
            { spaces: Number(keyword) || -1 }
        ]
    }).toArray();

    response.send(results);

});



// Sets port for server
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("Server is running on port " + port);
});