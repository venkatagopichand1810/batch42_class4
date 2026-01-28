// check if all elements satisfy condition
//true -> if all elements statisfy condtion 
//false -> if one fail

let marks = [90, 89, 100, 91, 34]

let proceed = marks.every(function(mark) {
    return mark > 36
})

console.log(proceed)


// reverse method: reverse the original array

let numbers = [1, 2, 3, 4, 5];
let names = ["A", "B", "C"]

numbers.reverse();
names.reverse()

console.log(numbers);
console.log(names)