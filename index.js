const express= require("express");
const app=express();
// console.log(app);

let port=3000;
app.listen(port,()=>{
    console.log("app is running");
})
app.get("/search",(req,res)=>{
     console.log(req.query.color);
    // if(!q){
    //     res.send("Nothing searched");
    // }
   
    res.send("My name is Nitin Kadiyan");
    
})


app.get("/",(req,res)=>{
    res.send("Connected to basic route");
})
app.get("/niku",(req,res)=>{
    res.send("aagye bete ura bhi");
})
app.get("/acha",(req,res)=>{
    res.send("yha bhi aagya");
})
app.get("/home",(req,res)=>{
    res.send("Home");
})
// app.get("/:username:id",(req,res)=>{
//     let {username,id}=console.log(req.params);
//     req.send(`welcome${username}to the webpage`);
// })
app.use((req,res)=>{
    console.log("Request recieved");
    // res.send("<h1>basic response</h1>");
})