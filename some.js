// some method checks whether at least one element satisfies the condition
// return true -> if any one matches
// return false -> if no elemenet matches


// is there any even number

let nums = [5, 7, 9, 13]

let result = nums.some(function(num) {
    return num % 2 === 0
})

console.log(result)

// any -ve number in the marks

let marks = [90, -4, 60, 70];

let marksFinal = marks.some(function(mark) {
    return mark < 0
})

console.log(marksFinal)