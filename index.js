const mongoose = require('mongoose');

// connecting mongoose with mongodb
main().then((res)=>{
    console.log("connection done");
})
    .catch(err => console.log(err));

// async function main() {
//   await mongoose.connect('mongodb://127.0.0.1:27017/test');
// }

// construction of a table according to mysql(schemma)
// const userSchema= new mongoose.Schema({
//     name:String,
//     email:String,
//     age:Number,
// })
// // to use it 
// const User=mongoose.model("User",userSchema);
// const Employee=mongoose.model("Employee",userSchema);


// Inserting into mongodb using mongoose
// const user1= new User({
//     name:"Adam",
//     email:"adam@gamil.in",
//     Age:45,
// })
// const user2= new User({
//     name:"Adamewmw",
//     email:"adamwmw@gamil.in",
//     Age:34,
// })
// //  just saved into memory not into the real database
// to save
// user1.save();


// user2.save().then((res)=>{
//     console.log(res);
// }).catch(err=>{
//     console.log(err);
// })
//  user2 ka data database me gya or even console me bhi aagya by using then (promises)

// to insert multiple values at once
// User.insertMany([
//     {name:"tony",email:"tonystark@yahooo.in",age:100},
//     {name:"Bruce wayne",email:"brushey@yahooo.in",age:45},
//    {name:"Whiet padhrey",email:"whietji@yahooo.in",age:70},
// ]).then((res)=>{
//     console.log(res);
// }).catch(err=>{
//     console.log(err);
// })

// to find something in particular db

// to find all
// User.find().then((res)=>{
//     console.log(res);
// })

// to find on the basis of a particular condition
// User.find({age:{$gt:50}}).then((res)=>{
//     console.log(res[0].name);
// })
// .catch(err=>{
//     console.log(err);
// })


//  to find a single result
// User.findOne({age:{$gt:50}})
// .then((res)=>{
//     console.log(res.name);
// })
// .catch(err=>{
//     console.log(err);
// })


//  to find by id
// User.findById("68a9febcd6d342e97cdec14f")
// .then((res)=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// })

// to update the data
// User.updateOne({name:"tony"},{email:"tonystarkironamna@gmail.com"})
// .then((res)=>{
//     console.log(res)
// })
// User.findById("68a9febcd6d342e97cdec14f")
// .then((res)=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// })
// to update the data and see it on consolelog
// User.findOneAndUpdate({name:"tony"},{email:"kadiyantonyironman@gmail.com"}).then((res)=>{
//     console.log(res);
// })

// to delete a data but it will no show on consolelog
// User.deleteOne({name:"tony"}).then((res)=>{
//     console.log(res);
// })
// to delete the data and show it on consolelog
// User.findOneAndDelete({name:"Adam"}).then((res)=>{
//     console.log(res);
// })




// Schema Validations
// ?to create a new database
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon')
}
const bookSchema= new mongoose.Schema({
    title: String,
    author:String,
    price:Number,
})
const Book= mongoose.model("Book",bookSchema);


let book1= new Book({
    title:"mindset",
    price:"399",
    author:"nitin kadiyan"
})
book1.save().then((res)=>{
    console.log("book is saved")
})