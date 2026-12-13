import React,{useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import "./Login.css";


function Login(){

const nav=useNavigate();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");



function login(){


axios.post(
"http://localhost:5000/login",
{
email:email,
password:password
}

)
.then((res)=>{


console.log(res.data);

if(res.data.success)
{
    localStorage.setItem("userEmail", email);

    alert("Login Successful");

    nav("/role");
}

else
{

alert("Invalid Email or Password");

}


})

.catch((error)=>{

console.log(error);

alert("Backend Connection Error");

});


}



return(

<div className="login-container">


<div className="login-box">


<h1>
FoodBridge AI
</h1>


<input

placeholder="Email"

value={email}

onChange={
(e)=>setEmail(e.target.value)
}

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={
(e)=>setPassword(e.target.value)
}

/>



<button onClick={login}>
Login
</button>


</div>


</div>

)


}


export default Login;