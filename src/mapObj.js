const myMap =  new Map()

myMap.set('name', 'mano')
myMap.set('age', 23)
myMap.set('obj', {})

// console.log(myMap);
// console.log(myMap.size);
// its using for avoid duplicate key value pair in Object

const noodles = new Set()

noodles.add('water')
noodles.add('masala')
noodles.add('noodle pack')
noodles.add('salt')

//console.log(noodles);
// console.log(noodles.values())
// As same as map, Set also used for avoid dublicate values in array

const todo = ['wakeup', 'breakfast','work','lunch', 'work', 'gym','work', 'sleep']

const todoList = new Set(todo)
todoList.add({'meeting': ['friends']})
//console.log (todoList);
// So Set la values ah get use pani vanga mudiyathu like map. so .get use pani value venum na map tha use pananum.
//todoList.has('play')
console.log(todoList.entries());// to get values
console.log(todoList.keys());// to get keys only
console.log(todoList.values());// to get values only
console.log(todoList.delete('lunch'));// to delete values
document.getElementById('to-do').innerHTML = todoList.values();
