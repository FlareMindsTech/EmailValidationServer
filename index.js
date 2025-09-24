import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";




dotenv.config();
const App = express();
 
App.use(express.json());
App.use(cors());
App.use(bodyParser.json());
App.use(bodyParser.urlencoded({ extended: true }));
App.use(express.static("public"));

mongoose.set("strictQuery", false);
mongoose.connect("mongodb://127.0.0.1:27017/Righttouchdatabase")
  .then(() => console.log("You! Connected to MongoDB..."))
  .catch((err) =>
    console.error("Could not connect to MongoDB... " + err.message)
  );

 
App.get("/", (req, res) => {
  res.send("welcome"); 
});

 

 
 
const port = process.env.PORT || 8768;
App.listen(port, () => {
  console.log("Server connected to " + port); 
}); 