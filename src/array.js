const fruits = ['apple', 'mango', 'grapes','strawberry','guava', 'pineApple']

//console.log(fruits.length);

const users =[ {
    id : 1,
    name: 'mano',
    dept: 'Computer'
    
},
{
    id : 2,
    name: 'surya',
    dept: 'Mech'
    
},
{
    id : 3,
    name: 'gowtham',
    dept: 'civil'
    
}]
// To get values
//console.log(users[2]);
//console.log(users[2].dept); console.log(users[2]['name'])
// fruits.forEach((fruit)=> {
//     console.log(fruit)
// })
//console.log(fruits.toString())
//fruits[3] = 'banana'
//--------------------------------------------------------

// To push values end of the array; unshift using for push the values in the start of the array;
//fruits.push('orange', 'berry')
// To remove the last element from array; shift using for remove from the start of the array;

//--------------------------------------------------------

//Slice
const myFruit = fruits.slice(2,6) // will remove first and fourth element
//console.log(myFruit)

//Splice
//const notMyfruit = fruits.splice(2,6)
//fruits.splice(2,6)
//console.log(fruits)
//console.log(notMyfruit); //will print deleted items so we have to use toSplice. It's not recommended
//const notMine = fruits.toSpliced(2,2)
//console.log(notMine)


// ---------------------------Merging ----------------------------------------
const breakfast= ['dosa', 'tea', 'vadai']
  const lunch= ['rice', 'sambar', 'eggs']
  const dinner= ['chapati', 'chicken', 'banana']

  //concat for merging
  const overall = breakfast.concat(lunch, dinner, 'juice')
  //console.log(overall)
  //console.log(toString(overall))
  //another method using spread operator
  const overallFood =[...breakfast, ...lunch, ...dinner, 'chips']
  //console.log(overallFood)

  const newFood = []
  newFood.push(...breakfast,...lunch, ...dinner, 'sweet')
  //console.log(newFood)

 

