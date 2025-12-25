  // Map method in Array
   const foods= ['dosa', 'tea', 'vadai']

   const newFoods = foods.map((food)=>{
    //console.log(food)
    return food
   })
   const newFoodItem = foods.map((food)=> food)

//    console.log(newFoods)
//    console.log(newFoodItem)

 const numbers = [1, 2, 3, 4, 5, 6, 7]

 //numbers.map((number)=> number*2) // it has a function but its not stored so it will give the old value, so we have to save it
 const squaredNum = numbers.map((number)=> number*2)
 console.log(squaredNum)