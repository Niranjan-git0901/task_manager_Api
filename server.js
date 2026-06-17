require("dotenv").config();//helps in loading environment variables from a .env file into process.env
const express = require('express');
const mongoose = require('mongoose');

const app = express();//creates an instance of an Express application, which is used to set up the server and define routes
app.use(express.json()); //without this line the server would not be able to parse incoming JSON payloads, which are commonly used in API requests and responses

app.get("/",(req,res)=>
{
    res.send("Taskmanager api");
})

app.listen(3000, () => {

    console.log("Server Started");

});

mongoose.connect(process.env.MONGO_URL)
.then(()=> {
    console.log("Mongodb connected");
})
.catch((err)=> {
    console.log(err);
})