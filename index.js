const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schemas/userSchema');
const articleModel = require('./Schemas/articleSchema');
const bookmarkModel = require('./Schemas/bookmarkSchema');
const historyModel = require("./Schemas/historySchema");
require('dotenv').config();
const helmet = require('helmet');
const limiter = require('express-rate-limit');
const cors = require('cors');


// Creating A Server 
const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());

const rateLimit = limiter.rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    limit: 5, // max 5 login attempts per 5 minutes
    message: { "message": "Please try after 5 minutes" }
});

app.use("/login", rateLimit);



function middleware(req, res, next) {
    let auth = req.headers.authorization;
    if (!auth) {
        res.status(401).send({ "message": "Unauthorized User" });
    } else {
        let token = auth.split(" ")[1];
        if (!token) {
            res.status(401).send({ "message": "Unauthorized User" });
        } else {
            jwt.verify(token, process.env.secret_Key, (err, success) => {
                if (success) {
                    req.user = success; // attaches { id, email, role } for your routes
                    next();
                } else {
                    res.status(401).send({ "message": "Invalid Token" });
                }
            });
        }
    }
}

//Register Endpoint
app.post('/register',(req,res)=>{
    let userCred = req.body;     //responsible to get data from client
    try{
        bcrypt.hash(userCred.password,10, async (err,hpass)=>{
            if(hpass){
                userCred.password=hpass;
                let data = await userModel.create(userCred)    //await is used here, cuz this line takes more time. 
                res.status(201).send({"message":"User Created Succesfully"})
            }
        })
   
    }
    catch(err){
        console.log(err)
    }
})

//Login Endpoint
app.post("/login",async (req,res)=>{
    let userCred= req.body;
    try{
        let data = await userModel.findOne({email:userCred.email})
        if(!data){
            res.send({"message":"User Not Found"})
        }
        else{
            bcrypt.compare(userCred.password, data.password, (err, success) => {
                if(success){
                    jwt.sign({id:data._id, email:userCred.email, role:data.role},process.env.secret_Key,(err,token)=>{
                        if(token){
                            res.send({"message":"User Login Success",
                                "Token":token
                            })
                        }
                        else{
                            res.send({"message":"Token not Generated"})
                        }
                    })
                }
                else{
                    res.send({"message":"Incorrect Password"})
                }
            })
        }
    }
    catch(err){
        console.log(err)
    }
})

//get all articles
app.get('/articles',async (req,res)=>{
    try{
        let data = await articleModel.find()
        res.send(data)
    }
    catch(err){
        res.send(err)
    }
})

//search articles by specific keyword
app.get("/articles/search", async (req,res)=>{
    let keyword = req.query.q;
    try{
        let data = await articleModel.find({title:{$regex:keyword,$options:"i"}})
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"message":"Server failed to Load"})
        console.log(err)
    }
})

//get one article by id
app.get("/articles/:id",async (req,res)=>{
    let articleId = req.params.id
    try{
        let data= await articleModel.findById(articleId);  
        if(!data){
            res.status(400).send({"message":"Article Not Found"})
        }
        else{
            res.status(200).send(data)
        }
    }
    catch(err){
        res.status(500).send({"message":"Server failed to Load"})
        console.log(err)
    }
})

//Bookmark

// Save an article to bookmarks
app.post("/bookmarks/:articleId", middleware, async (req, res) => {
    try {
        await bookmarkModel.create({
            userId: req.user.id,
            articleId: req.params.articleId
        });
        res.status(201).send({ message: "Article Bookmarked" });
    } catch (err) {
        if (err.code === 11000) {
            res.status(400).send({ message: "Article already bookmarked" });
        } else {
            res.status(500).send({ message: "Failed to bookmark article" });
        }
    }
});

// Get all saved bookmarks for logged-in user
app.get("/bookmarks",middleware, async (req, res) => {
    try {
        let data = await bookmarkModel
            .find({ userId: req.user.id })
            .populate("articleId");
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ message: "Failed to load bookmarks" });
    }
});


// Remove a saved bookmark
app.delete("/bookmarks/:articleId", middleware, async (req, res) => {
    try {
        await bookmarkModel.findOneAndDelete({
            userId: req.user.id,
            articleId: req.params.articleId
        });
        res.status(200).send({ message: "Bookmark Removed" });
    } catch (err) {
        res.status(500).send({ message: "Failed to remove bookmark" });
    }
});

// Record an article as read
app.post("/history/:articleId", middleware, async (req, res) => {
    try {
        await historyModel.findOneAndUpdate(
            { userId: req.user.id, articleId: req.params.articleId },
            { readAt: Date.now() },
            { upsert: true, new: true }
        );
        res.status(200).send({ message: "Added to reading history" });
    } catch (err) {
        res.status(500).send({ message: "Failed to update history" });
    }
});

// Get reading history for logged-in user
app.get("/history", middleware, async (req, res) => {
    try {
        let data = await historyModel.find({ userId: req.user.id }).populate("articleId").sort({ readAt: -1 });
        res.status(200).send(data);
    } catch (err) {
        res.status(500).send({ message: "Failed to load history" });
    }
});



//Connecting to MongoDB
mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("Connected to Database"))
.catch((err)=>console.log(err));


//Assigning a port Number
app.listen(process.env.port, () => {
    console.log("Server is running on port");
});