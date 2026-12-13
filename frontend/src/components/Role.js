import React from "react";
import {useNavigate} from "react-router-dom";
import "./Role.css";


function Role(){

const navigate = useNavigate();


return(

<div className="role-container">


<div className="role-card">


<h1>
Choose Your Role
</h1>


<button 
onClick={()=>navigate("/donate")}
>
🍱 Donate Food
</button>


<button
onClick={()=>navigate("/need")}
>
🤝 Need Food
</button>


</div>


</div>

)

}


export default Role;