const mongoose=require("mongoose");
const initdata=require("./data.js");
const Listing= require("../Models/listing.js");

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}
main().then(()=>{
    console.log("connection successful");
})
.catch(err=>{
console.log(err);
});
const initDB= async()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("done");
}
initDB();