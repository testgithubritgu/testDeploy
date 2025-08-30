const express = require("express")
const app = express()


app.get("/",(req ,res )=>{
    res.send("hello")
})
app.get("/login",(req ,res )=>{
    res.send("login user")
})


app.listen(3001,()=>{
    console.log(
        "server on 3001"
    )
})