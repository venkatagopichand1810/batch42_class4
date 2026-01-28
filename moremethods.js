// map...creates the new array by applying the functiom on each element

// array.map(function(element) {
    // return newValue
// })

// double the numbers

let numbers = [1, 2, 3, 4, 5];

let doubleNumbers = numbers.map(function(number){
    return number * 2
})

console.log(doubleNumbers)


// exract the property from the objects 
let users = [
    {name: "rama", age: 45},
    {name: "venkat", age: 67}
]

let names = users.map(function(user) {
    return user.name
})

console.log(names)