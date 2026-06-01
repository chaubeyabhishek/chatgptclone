const express = require('express');
const app = express();


app.use(express.json());

require("./config/database").connectdb();

const chattingHistory = {};
const user = require("./routes/mssg");
app.use("/api" , user);
app.listen(3000 , ()=>{
  console.log("Listening at port 3000");
})