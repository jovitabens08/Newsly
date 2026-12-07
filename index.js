const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schemas/userSchema');
const articleModel = require('./Schemas/articleSchema');

// Creating A Server 
const app = express();
app.use(express.json())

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
                    jwt.sign({id:data._id, email:userCred.email, role:data.role},"Newsly@9907",(err,token)=>{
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

//News Endpoint
app.get('/articles',async (req,res)=>{
    try{
        let data = await articleModel.find()
        res.send(data)
    }
    catch(err){
        res.send(err)
    }
})

//Connecting to MongoDB
mongoose.connect("mongodb://localhost:27017/Newsly")
.then(()=>console.log("Connected to Database"))
.catch((err)=>console.log(err));


//Assigning a port Number
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});