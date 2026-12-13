import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./Donate.css";


function Donate() {


const [data,setData] = useState({

    donor:"",
    foodName:"",
    quantity:"",
    expiry:"",
    location:"",
    phone:"",
    foodType:"Rice"

});


const [msg,setMsg] = useState("");

const [aiResult,setAiResult] = useState(null);

const [loading,setLoading] = useState(false);




// Handle input changes

const handleChange = (e)=>{


setData({

    ...data,

    [e.target.name]:e.target.value

});


};




// AI Food Safety Check

const checkAI = async()=>{


try{


const result = await axios.post(

"http://localhost:7000/predict",

{

expiry:data.expiry

}

);



setAiResult(result.data);


return true;


}

catch(error){


console.log(error);


setMsg(
"❌ AI Server is not running"
);


return false;


}


};





// Save Donation

const donateFood = async()=>{


try{


const response = await axios.post(

"http://localhost:5000/donate",

data

);



setMsg(
"✅ "+response.data.message
);



}

catch(error){


console.log(error);


setMsg(
"❌ Donation failed"
);


}


};






// Button function

const handleDonate = async()=>{


if(
!data.foodName ||
!data.quantity ||
!data.expiry ||
!data.location ||
!data.phone
){

setMsg(
"⚠️ Please fill all details"
);

return;

}



setLoading(true);



const ai = await checkAI();



if(ai){

await donateFood();

}



setLoading(false);


};






return(


<div className="donate-page">


<motion.div


className="donate-card"


initial={{

opacity:0,

y:80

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


<p>

Help reduce food waste with FoodBridge AI

</p>





<input

name="donor"

placeholder="Donor Name"

value={data.donor}

onChange={handleChange}

/>





<select

name="foodType"

value={data.foodType}

onChange={handleChange}

>


<option>
Rice 🍚
</option>


<option>
Vegetables 🥦
</option>


<option>
Fruits 🍎
</option>


<option>
Meals 🍱
</option>


<option>
Snacks 🍪
</option>


</select>





<input

name="foodName"

placeholder="Food Name"

value={data.foodName}

onChange={handleChange}

/>





<input

name="quantity"

placeholder="Quantity (Example: 5kg)"

value={data.quantity}

onChange={handleChange}

/>





<input

name="phone"

placeholder="Donor Phone Number"

value={data.phone}

onChange={handleChange}

/>





<label>

Expiry Date

</label>


<input

type="date"

name="expiry"

value={data.expiry}

onChange={handleChange}

/>





<input

name="location"

placeholder="Pickup Location"

value={data.location}

onChange={handleChange}

/>






<button

onClick={handleDonate}

disabled={loading}

>


{

loading ?

"Checking AI 🤖..."

:

"🤖 AI Verify & Donate"

}


</button>





{

aiResult &&

<motion.div


className="ai-result"


initial={{

scale:0

}}


animate={{

scale:1

}}


>


<h3>
🤖 AI Food Analysis
</h3>


<p>

Safety Score:

<strong>

{aiResult.score}%

</strong>

</p>


<p>

Status:

{aiResult.status}

</p>


<p>

Days Left:

{aiResult.days_left}

</p>


</motion.div>


}





<h3>

{msg}

</h3>





</motion.div>



</div>


);


}


export default Donate;