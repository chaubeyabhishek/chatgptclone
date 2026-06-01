const mongoose = require('mongoose');
require('dotenv').config();

exports.connectdb = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>console.log("Database connected successfully"))
    .catch((err)=>{
        console.log("Database connected issue");
        console.error(err);
        process.exit(1);
    })
    
}