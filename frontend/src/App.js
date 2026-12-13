import React from "react";
import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import Login from "./components/login";
import Register from "./components/Register";
import Role from "./components/Role";
import Donate from "./components/Donate";
import AI from "./components/AI";
import Home from "./components/home";
import Need from "./components/Need";


function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route path="/role" element={<Role/>}/>

<Route path="/donate" element={<Donate/>}/>

<Route path="/home" element={<Home/>}/>
<Route path="/ai" element={<AI/>}/>
<Route path="/need" element={<Need/>}/>




</Routes>


</BrowserRouter>


)

}


export default App;