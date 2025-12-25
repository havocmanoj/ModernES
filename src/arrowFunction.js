// Functions
// function greet(fName, lName){
//    console.log('Hello this is '+ fName+ ' last name is '+ lName);
// }
// //greet('Manoj','Kumar');

// // Invoked function
// (function greetUser(){
//     //console.log('Hello this is Manoj from invoked')
// })();

// // Function expression
// const greeting = function greetMsg(){
//     console.log('Hello this is Manoj kumar from expression')
// }
// //greeting();

// //Anonymous Function
// const anonFunc = function(){
//     console.log('Hello from anonymous function')
// }
//anonFunc()

// Arrow functions
const hello = ()=> {
   console.log('Hello from arrow function')
}
//hello()

const square =(a)=> { return a* a } // we can avoid the paranthesis when we assign single parameter
//console.log(square(7))

// arrow function with multiple arguments
const sum =(a, b) => a + b; // one line la panum pothu automatic ah return panirum aana block la panuna return namma type pananum
//console.log(sum(3,6))

// arrow function with object
const person = {
    fName: 'Manoj',
    lName: 'Kumar',
    dept: 'CS',
    fullName: ()=>{ 
        return person.fName+' '+ person.lName},// in arrow function we can't use this. operator
    getFullName(){
        return this.fName + ' '+ this.lName;
    },
}

// console.log(person.fullName())
// console.log(person.getFullName())

// Arrow functions in callback
const numbers =[1,2,3,4,5,6,7,8]

const squared = numbers.map((number)=> number * number)
//console.log(squared)

//Returning object literral in arrow functions

const studentInfo = ()=>{
    return {
       id: 1,
       name: 'mano',
       passedOut: 2024
    }
}
console.log(studentInfo())
// in a different way4
const mobileDetails = ()=>(
    {
       id: 2,
       brand: 'Vivo',
       model: 2024
    }
)
console.log(mobileDetails())
