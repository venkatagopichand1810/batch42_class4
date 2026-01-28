// splice, slice and join

// splice...remove elements, add elements and replace elements

//array.splice(startIndex, deleteCount, item1, item2,.......)


let numbers = [10, 20, 30, 40, 50];

// remove 2 elements from index 1

// let remove = numbers.splice(1, 2);
// console.log(remove)

 numbers.splice(1, 2, "venkat1", "venkat2");
console.log(numbers)



// slice....creates the new array by copying the portion of the array
//array.slice(startIndex, endIndex);
// startIndex(included)
//endindex(excluded)


let numbs = [10, 20, 30, 40, 50];

let part = numbs.slice(2, 5);
console.log(part)


// join...convert array to single string with the separator 

let names = ["ram", "venkat", "john"];
let result = names.join(" ")
console.log(result)