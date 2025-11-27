const express = require("express");
const app = express();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const port = 5000;
const cors = require("cors");
require("dotenv").config();

//middle ware
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

const uri = `mongodb+srv://${process.env.DB_User}:${process.env.DB_Pass}@cluster0.qdankrh.mongodb.net/?appName=Cluster0`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});
async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();

        const db = client.db("QuickCart");
        const productCollection = db.collection("products");

        // product api
        app.get("/products", async (req, res) => {
            const query = {};
            const { email } = req.query;
            console.log(req.query);

            if (email) {
                query.ownerEmail = email;
            }

            const cursor = productCollection.find(query);
            const result = await cursor.toArray();
            res.send(result);
        });

        app.post("/products", async (req, res) => {
            const product = req.body;

            const result = await productCollection.insertOne(product);
            res.send(result);
        });

        app.delete("/products/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };

            const result = await productCollection.deleteOne(query);
            res.send(result);
        });
        app.get("/products/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await productCollection.findOne(query);
            res.send(result);
        });

        // await client.db("admin").command({ ping: 1 });
        // console.log(
        //     "Pinged your deployment. You successfully connected to MongoDB!"
        // );
    } finally {
    }
}
run().catch(console.dir);

app.get("/", (req, res) => {
    res.send("server is  running ");
});

app.listen(port, () => {
    // console.log(`Example app listening on port ${port}`);
});
