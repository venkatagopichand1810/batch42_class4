// filter() creates the new array containing all the elements that satisfy the condition


let numbers = [50, 100, 150, 200, 250];

let result = numbers.filter(function(number)  {
    // return number % 2 === 0
    return number > 100
})

console.log(result)

// array of students

let students = [
    {name: "ravi", age: 54},
    {name: "rama", age: 25},
    {name: "venkat", age: 64}
]

let filterStudent = students.filter(function (student) {
    return student.age > 50
})

console.log(filterStudent)