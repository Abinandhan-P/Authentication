const { urlencoded } = require('express');
const mongoose = require('mongoose')

module.exports = async () =>{
    const uri = process.env.DB;

    try{
        await mongoose.connect(uri)
        console.log("Connected  to mongo DB");
    }
    catch(err){
        console.log("Connection error :",err.message);
        process.exit(1);
    }
};