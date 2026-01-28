//sort method arranges array elements in the order 

let names = ["iphone", "vivo", "BPL", "samsung"];
names.sort()
console.log(names)

// // ex: 2
let values = [10, 20, 100, 30, 200, 300, 4, 400, 40];
values.sort();
console.log(values); //will not work 

// we are going to use compare function..

// compare function tell sort how to compare two numbers

// array.sort(function(a, b) {
//     return a - b //ascending
// })

// array.sort(function(a, b) {
//     return b - a //descending
// }


let values1 = [10, 20, 100, 30, 200, 300, 4, 400, 40];
values1.sort(function(a, b) {
    return a - b //ascending
})

values1.sort(function(a, b) {
    return b - a //descending
})
console.log(values1); 