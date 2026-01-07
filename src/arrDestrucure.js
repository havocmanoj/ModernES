 //1.Array destructuring
 const [ physics, maths, chemistry] = [49, 39, 60]
 //console.log('physics: ',physics ,'maths: ' ,maths, 'chemistry: ', chemistry);

 // 2.undefined values
  const [ tamil, english, computer] = [79, 59]
  //console.log (tamil, computer)

  //3.Skipped values
  let [first, ,third, fourth] = [1,2,3,4]
  //console.log(first, third)

  //4.Default value
  let [firstName = 'Mani'] = ['Mano']
  //console.log(firstName)

  //5.Rest syntax or Spread operator syntax
  //let [one, two, three, ...remaining] = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  //console.log(one, two, three, ...remaining)
  // let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  // let [one, two, three, ...balance] = numbers
  // console.log(one, two, three, ...balance)
  //6. Nested array destructure
  //let [one, two, [three, four], five, six ] = [1, 2, [3, 4], 5, 6]
   //console.log(one, two, three, four, five, six)
  
  // Funtions
  function myName(){
    return ['Manoj','kumar']
  }
 // const [fName, lName] =myName();
  //console.log(fName, lName);

  // Loop

  let myDetails = [
    ['surya', 'sivakumar', 'siva@gmail.com'],
    ['arya', 'kumar', 'arya@gmail.com']
  ]

  //for( let num of myNum ){ console.log(firstName)} normal syntax
  for (let [fName, lName, gmail]of myDetails){
    //console.log(`Hi this is ${fName}, My Last name is ${lName} and My Gmail id is ${gmail} `)
  }

// practice 

const userDetails = [
    {
        id: 11,
        name: 'aakash',
        dept: 'mech' 
    },
     {
        id: 12,
        name: 'bala',
        dept: 'physic'
    },
     {
        id: 13,
        name: 'celine',
        dept: 'mech'
    }
]

let [firstUser, secondUser, thirdUser] = userDetails;

//console.log(firstUser.name, secondUser.name, thirdUser.name)

// destructure from API response
const response = {
    state : 200,
    data : [ 23, 45, 68]
};

let [num1, num2, num3] = response.data;
//console.log(num1, num2, num3);