import Role from "./components/Role";
import "./App.css";


function App(){

return(

<div className="app">


<div className="background">

<span></span>
<span></span>
<span></span>
<span></span>
<span></span>

</div>



<header>

<h1>
🌱 FoodBridge AI
</h1>

<p>
AI Powered Food Waste Management Platform
</p>

</header>



<section className="hero">


<h2>
Connecting Surplus Food
<br/>
With People In Need
</h2>


<p>
Using Artificial Intelligence to reduce food waste,
predict expiry and connect donors with receivers.
</p>


<button>
Explore Platform
</button>


</section>



<Role/>


</div>

)

}


export default App;