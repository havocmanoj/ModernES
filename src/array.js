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
    //Modifying Methods (Mutate the Original Array) 
//--------------------------------------------------------
// push(...items): Adds one or more elements to the end of an array and returns the new length.
// unshift(...items): Adds one or more elements to the beginning of an array and returns the new length.
// fruits.push('orange', 'berry')
// pop(): Removes the last element from an array and returns that element.
// shift(): Removes the first element from an array and shifts all other elements to a lower index, returning the removed element.
//splice(start, deleteCount, ...items): A versatile method that can insert, remove, or replace elements at a specific index. It returns an array of the removed elements.

//--------------------------------------------------------
    // Non-Modifying Methods (Return a New Array) 
//--------------------------------------------------------
//map(callbackFn): Creates a new array populated with the results of calling a provided function on every element in the array.
//filter(callbackFn): Creates a new array with all elements that pass the test implemented by the provided function.
//concat(...arrays): Merges two or more arrays, returning a new, combined array.
//slice(start, end): Extracts a portion of an array into a new, shallow-copied array object.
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

 

