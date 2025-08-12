const express= require("express");
const app=express();
const port =3000;
app.set("view engine","ejs");
const path= require("path");
app.listen(port,()=>{
    console.log(`listening on port${port}`);

})
app.set("Views",path.join(__dirname,"/Views"))

app.get("/rollDice",(req,res)=>{
    res.render("rollDice.ejs");
})
app.get("/Home",(req,res)=>{
    res.render("home.ejs");
})