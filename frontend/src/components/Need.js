import React,{useEffect,useState} from "react";
import axios from "axios";
import {motion} from "framer-motion";
import "./Need.css";


function Need(){


const [foods,setFoods]=useState([]);




useEffect(()=>{


getFoods();


},[]);





const getFoods=async()=>{


const res = await axios.get(
"http://localhost:5000/foods"
);


setFoods(res.data);


};







const requestFood=async(id)=>{


try{


const res = await axios.post(

`http://localhost:5000/request-food/${id}`

);



alert(res.data.message);



getFoods();


}


catch(error){


alert(
"Request Failed"
);


}



};







return(


<div className="need-page">


<h1>
🍱 Available Food
</h1>



<div className="food-container">



{

foods.map((food)=>(


<motion.div

className="food-card"

key={food._id}


initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

>



<h2>

{
food.foodType==="Rice"?
"🍚":

food.foodType==="Fruits"?
"🍎":

food.foodType==="Vegetables"?
"🥦":

"🍱"

}

{food.foodName}


</h2>



<p>
📦 Quantity :
{food.quantity}
</p>



<p>
📅 Expiry :
{food.expiry}
</p>




<p>
📍 Location :
{food.location}
</p>



<p>
☎ Donor :
{food.phone}
</p>



<p>
Status :
{food.status}
</p>




<button

disabled={
food.status==="Requested"
}


onClick={()=>requestFood(food._id)}

>


{

food.status==="Requested"

?

"Requested"

:

"Request Food"

}



</button>



</motion.div>



))


}



</div>


</div>


)



}


export default Need;