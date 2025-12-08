const {MongoClient} = require("mongodb");
const client = new MongoClient("mongodb://localhost:27017");
client.connect();
const db = client.db("react-database");

db.collection("users").insertOne({ name: "Sai Prasad", email: "abc@gmail.com"});
db.collection("users").insertMany([
    { name: "Sarvil", email: "sar@gmail.com", age: 4},
    { name: "Renith", email: "Ren@gmail.com", age: 1 }
]);
console.log("Connected to MongoDB");

