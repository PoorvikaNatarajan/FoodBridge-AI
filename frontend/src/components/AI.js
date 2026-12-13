function matchFood(food,requests){

return requests.filter(item=>{

return (

item.location===food.location

&&

item.type===food.foodName

)

})

}

export default matchFood;