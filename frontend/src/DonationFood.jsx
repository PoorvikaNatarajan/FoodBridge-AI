import {useState} from "react";
import axios from "axios";
import {motion} from "framer-motion";
import "./Donate.css";


function DonateFood(){


const [donor,setDonor]=useState("");
const [foodName,setFoodName]=useState("");
const [quantity,setQuantity]=useState("");
const [expiry,setExpiry]=useState("");
const [location,setLocation]=useState("");

const [message,setMessage]=useState("");



const donateFood=async()=>{


try{


const response = await axios.post(

"http://localhost:5000/donate",

{

donor,
foodName,
quantity,
expiry,
location

}

);



setMessage(response.data.message);


}

catch(error){

console.log(error);

setMessage(
"Donation failed"
);

}


}



return(


<motion.div

className="donate-card"

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

>


<h1>
🍱 Donate Food
</h1>



<input

placeholder="Donor Name"

onChange={
(e)=>setDonor(e.target.value)
}

/>



<input

placeholder="Food Name"

onChange={
(e)=>setFoodName(e.target.value)
}

/>



<input

placeholder="Quantity"

onChange={
(e)=>setQuantity(e.target.value)
}

/>



<input

placeholder="Expiry Date"

onChange={
(e)=>setExpiry(e.target.value)
}

/>



<input

placeholder="Location"

onChange={
(e)=>setLocation(e.target.value)
}

/>



<button onClick={donateFood}>

Donate Now

</button>



{
message &&

<motion.div

className="result"

initial={{
scale:0
}}

animate={{
scale:1
}}

>

{message}

</motion.div>

}



</motion.div>


)


}


export default DonateFood;