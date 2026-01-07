// School student, Collage student, working professional

class SchoolStudent {
    constructor (name, age, standard){
        this.name = name;
        this.age = age;
        this.standard = standard;
      }
      bio(){
        return `Hi my name is ${this.name} and I'm ${this.age} years old`
      }
      intro(){
        return `Hello this is ${this.name} and I'm studying ${this.standard}th Standard`
      }
}
const schoolStudent = new SchoolStudent('mano', 13, 10)

console.log(schoolStudent)