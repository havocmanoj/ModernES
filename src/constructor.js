//------------------------------------------
// Constructor function 
// 1. named with a capital letter first 2. this keyword refers to the specific new object instance being created.
// 3. must be called using the new operator 4. do not have a return statement. 
//-----------------------------------------
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.introduce = function() {
          return  `Hi this is :${name} and I'm ${age} years old`
    }
}
const person1 = new Person('mano', 23)
console.log(person1)        
//=============================
//  normal method
function createPerson(name, age){
    let obj = {};
    obj.name = name;
    obj.age = age;
    obj.introduce = function (){
        return `Hi this is :${obj.name} and I'm ${obj.age} years old`
    }
   return obj
}
const createdPerson1 = createPerson('mano', 24)
const createdPerson2 = createPerson('havoc', 23)

// Factory function
function createPersonFac(name, age){
    const place = 'Erode'
    return{
        name : name,// key um value um same ah iruntha just name mattum enter panuna pothum
        age,
        intro(){
        return `Hi this is :${obj.name} and I'm ${obj.age} years old`
         } 
       }
}
const person3 = createPersonFac('manoj', 25)



