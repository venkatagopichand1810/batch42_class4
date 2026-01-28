// reduce takes many valus in an array and reduces them into one single array

// array.reduce(function(accumulator, currentValue) {
//     return newvalue
// }, initalvalue)

//accumulator .... result collected so far
// currentvalue ....current element from the array
// initiaValue .... starting value of the accumulator 


// let numbers = [10, 20, 30, 40];

// let sum = numbers.reduce(function(acc, curr){
//     return acc + curr
// }, 0)

// console.log(sum)
// 1) acc = 0, curr = 10, 0 + 10 = 10
// 2) acc = 10, curr = 20, 10 + 20 = 30
// 3) acc = 30, curr = 30, 30 + 30 = 60
// 4) acc = 60, curr = 40, 60 + 40 = 100


let numbers = [10, 20, 30, 40, 50];

// // remove 2 elemnets from index 1
// // let removedElements = numbers.splice(1, 2);

// let remove = numbers.splice(1, 2); // removes 20, 30
// console.log(remove);   // [ 20, 30 ]    

numbers.splice(1, 2, "parin1", "parin2", "something", "sometihng1111");
console.log(numbers);