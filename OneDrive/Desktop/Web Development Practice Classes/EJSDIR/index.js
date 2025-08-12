const express= require("express");
const app=express();
const port =3000;
app.use(express.static("public"))
app.set("view engine","ejs");
const path= require("path");
app.listen(port,()=>{
    console.log(`listening on port${port}`);

})
app.set("views",path.join(__dirname,"/views"))

app.get("/rollDice",(req,res)=>{
    let diceval=Math.floor(Math.random()*6)+1;
    res.render("rollDice.ejs",{num:diceval});
})
app.get("/Home",(req,res)=>{
    res.render("home.ejs");
})
app.get("/ig/:username",(req,res)=>{
    let {username}= req.params;
   const instadata= require("./data.json");
   console.log(instadata);
   const data = instadata[username];
   console.log(data);

    res.render("insta.ejs",{data});
})
