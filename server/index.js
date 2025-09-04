require('dotenv').config()

const express = require('express')
const cors = require('cors');
const db = require('./db');

const app = express()
const userRouts = require('./routs/users.js')
const{User} = require('./model/User.js')
const authRouts = require('./routs/auth.js')
const auths = require('./middle/auth.js')
app.use(cors());
app.use(express.json());

app.use('/api/users',userRouts)
app.use('/api/auth',authRouts)

//connecr ot db
db()
app.get('/',(_req,res) => {
    res.send("Api is running")
})
//jwt token verify

app.get('/api/me',auths,async(req, res)=>{
    const me = await User.findById(req.user.id).select('-passwordHash');
    if(!me) return res.status(404).send("user not Found")
        res.send(me)
})

const port = process.env.PORT || 5000
app.listen(port,()=>console.log(`Listing on Port ${port}`))