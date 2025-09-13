const express= require("express");
const app=express();
const mongoose= require("mongoose");
const ejs= require("ejs");
const path= require("path");
const methodOverride= require("method-override");
const Listing = require("./Models/listing.js");
const ejsMate= require("ejs-mate");
const wrapAsync= require("./utils/wrapAsyns.js")
const ExpressError=require("./utils/ExpressError.js")
const {listingSchema}= require("./schema.js");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}
main().then(()=>{
    console.log("connection successful");
})
.catch(err=>{
console.log(err);
})



// for testing of insertion of data
app.get("/testlisting", async(req,res)=>{
let sampletesting=new Listing({
    title:"My villa",
    description:"Very beautiful",
    price:1200,
    location:"Goa",
    country:"India",
});
await sampletesting.save();
console.log("Data is saved");
res.send("done");
})

const validateListing=(req,res,next)=>{
     let {error}=listingSchema.validate(req.body);
   
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    } else{
        next();
    }
}

// index route
app.get("/listings",wrapAsync(async (req,res)=>{
    let allListings=await Listing.find({});
        // console.log(res);
        res.render("listings/index.ejs",{allListings});
    }))



// New and Create route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})

app.post("/listings",validateListing, wrapAsync(async (req,res,next)=>{
   
    const newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
})
);

app.get("/listings/:id",wrapAsync(async (req,res)=>{
    let{id}=req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs",{listing});
}))

// edit route
app.get("/listings/:id/edit",wrapAsync(async (req,res)=>{
    let {id}= req.params;
    const listing =  await Listing.findById(id);
    // res.send("ok");
    res.render("listings/edit.ejs", {listing} );
}))
// update route
app.put("/listings/:id",validateListing,wrapAsync(async(req,res)=>{
    let{id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    // res.redirect("/listings");
    res.redirect(`/listings/${id}`);
}))


// Delete route
app.delete("/listings/:id",wrapAsync(async (req,res)=>{
    let{id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
}))


app.all(/.*/,(req,res,next)=>{
    next(new ExpressError(404,"Page not found!"));
});

app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong"}=err;
    // res.status(statusCode).send(message);
     res.status(statusCode).render("error.ejs",{err});
})

app.listen(8080,()=>{
    console.log("App is listening on port 8080")
})