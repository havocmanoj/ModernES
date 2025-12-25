//Clousers
// const fullName= 'Manoj kumar' //Global scope variable

// function outerFunction(outerScope, innerScope){

//     const myName ='mano' //local variable 
//     console.log('This is outer:', outerScope)
    
//     const innerFunction = (innerScope) =>{
//         console.log('inner variable:', innerScope)
//         console.log('Hi this is', myName)
//      }
//      innerFunction(innerScope)
// }
// outerFunction(200, 300)

function outer(outerScope){
   //console.log('outer function is running')
    const inner = (innerScope)=>{
        console.log('this is outer: ',outerScope)
        console.log('this is inner:', innerScope)
    }
    return inner
}
//const func = outer("outside variable")
//func('innerScope variable')

// another example

function points(total){
     const totalPoints = total

    const addPoints =(point) =>{
       return totalPoints + point;
    }
    const deletePoints =()=>{
       return totalPoints -1;
    }
    const getPoints =() =>{
        const getPoints = totalPoints
       return getPoints;
    }
    return{ addPoints, deletePoints, getPoints }
}
const table= points(20)
//console.log(table.addPoints(30))
//console.log(table.deletePoints())
//console.log(table.getPoints())

// Callback
// SetTimeOut will have one handler and Time handler
setTimeout( ()=>{
   //console.log('running after 3 seconds')
}, 3000
)
// intha function ah extract pani veliya kuda use panikalam
function Callback(){
    console.log('running after 5 seconds')
}
setTimeout(Callback, 5000)// here we don't have to call function like using paranthesis. we just have to call reference



