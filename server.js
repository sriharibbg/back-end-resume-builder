const express=require('express')

const cors = require('cors');  
const bodyParser= require('body-parser');
const cookieParser = require('cookie-parser');
const app =express()
const {dbConnect}=require('./utiles/db')

// Allow larger request bodies
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
app.use(cors({
  origin: ["http://localhost:3000"],
  // must be your frontend URL
  credentials: true,           // if you need cookies/authorization headers
}));
app.use(bodyParser.json())
app.use(cookieParser())
require('dotenv').config()


app.use('/api',require('./routes/authRoutes'))
app.get('/apis',(req,res)=>res.send('My backend'))
const port=process.env.port
dbConnect()
app.listen(port,()=>console.log(`Server is running on port ${port}`))