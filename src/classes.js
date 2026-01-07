//------------------------------
//   Problems in constructor function
// 1. Syntax and readability 2.Inheritence= Complex implementation 3. No built-in checks for new;
// 3. No built-in checks for new; 4. Sharing methods are little difficult
//------------------------------
function Person(name, age) {
    this.name = name;
    this.age = age;
    // this.introduce = function() {
    //       return  `Hi this is :${name} and I'm ${age} years old`
    // }
    if (new.target == Person){
        this.name = name
        this.age = age
    }
    else{
        throw new Error ('Function must be called with new keyword')
    }// as a devloper we need to code this to avoid error, But ES6 developer finds classes to make this very easy. 
}
const person1 = new Person('mano', 23)
//const person2 = Person('havoc', 22) // for debug errors
//console.log (person1.introduce()===person2.introduce())// It's bad practice because its copying this function everytime. It will affect performance

Person.prototype.introduce = function(){
          return  `Hi this is :${this.name} and I'm ${this.age} years old`
    }

//------------------------------
// A Class define a blueprint for creating objects with shared properties and methods.
// 1.Built-in check for new 2. Support for 'super' in constructors and methods
// 3. Simplicity, especially when dealing with sub-classes or built-in types like error or array.
//------------------------------
class NewPerson {
    constructor(name, age){
        this.name = name
        this.age = age
    }
    intro(){
         return `Hi this is ${this.name} and I'm ${this.age} years old`
     }
}
const invitedPerson1 = new NewPerson('mano', 24)
const invitedPerson2 = new NewPerson('havoc', 23)

//console.log(invitedPerson1.intro());
// Classes la yum different types iruku like functions declarations, named functions(experssion) and anonymous.
const Human = class {
    constructor(name){
        this.name = name
    }
}
const human= new Human('hari')
console.log(human);

