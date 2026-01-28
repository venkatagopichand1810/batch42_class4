// fill replaces the elements iwth the static value
// array.fill(value, startindex, endindex)
//startindex ...inclusive
//endindex ....exclusive (endindex will be excluded)

let arr = [1, 2, 3, 4, 5];
//arr.fill(100); 
// arr.fill(1009, 1)
arr.fill(1009, 1, 4); //1, 1009, 1009, 1009, 5
console.log(arr)