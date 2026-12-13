const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const FoodRequest = require("./models/FoodRequest");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());



// MongoDB Connection

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.log("MongoDB Error:",err);
});




// ================= USER MODEL =================


const UserSchema = new mongoose.Schema({

    email:String,

    password:String,

    role:String

});


const User = mongoose.model(
    "User",
    UserSchema
);





// ================= REGISTER =================


app.post("/register",async(req,res)=>{


try{


const user = new User(req.body);


await user.save();


res.json({

message:"Registered Successfully"

});


}

catch(error){

res.status(500).json(error);

}


});





// ================= LOGIN =================


app.post("/login",async(req,res)=>{


try{


const user = await User.findOne({

email:req.body.email,

password:req.body.password

});



if(user){


res.json({

success:true,

role:user.role

});


}

else{


res.json({

success:false

});


}


}

catch(error){

res.status(500).json(error);

}


});






// ================= FOOD MODEL =================


const FoodSchema = new mongoose.Schema({


foodType:String,


foodName:String,


quantity:String,


expiry:String,


location:String,


phone:String,


donor:String,



status:{

type:String,

default:"Available"

}


});



const Food = mongoose.model(

"Food",

FoodSchema

);






// ================= DONATE FOOD =================


app.post("/donate",async(req,res)=>{


try{


const food = new Food(req.body);



await food.save();



res.json({

message:"Food Listed Successfully"

});


}

catch(error){


res.status(500).json(error);


}



});







// ================= GET FOOD =================


app.get("/foods",async(req,res)=>{


try{


const foods = await Food.find({

status:"Available"

});



res.json(foods);



}

catch(error){

res.status(500).json(error);

}


});







// ================= REQUEST FOOD =================


app.post("/request-food/:id",async(req,res)=>{


try{


const food = await Food.findById(
req.params.id
);



if(!food){


return res.json({

success:false,

message:"Food not found"

});


}




food.status="Requested";



await food.save();




res.json({

success:true,

message:"Food request sent successfully"

});



}

catch(error){


res.status(500).json(error);


}


});







// SERVER START


app.listen(5000,()=>{


console.log("Server Running on port 5000");


});