// array is the special variable that can store multiple values in a single variable

// let student1 = "venkat";
// let studnet2 = "ravi"
// let student3 = "rama"

// console.log(student1)
// console.log(studnet2)

let students = ["venkat", "rama", "ravi", "john"];

// if we wanted to access the array values we have use index, for array index will start from 0

console.log(students[0]);
console.log(students[1]);
console.log(students[2]);
console.log(students[3])


// in array we can store any type of data

let anyData = [10, "hello", true, null, {name: "venkat"}];
console.log(anyData[0]);
console.log(anyData[1])
console.log(anyData[2])
console.log(anyData[4].name);

//length the of the array
console.log(anyData.length)

// update the value of 0 index...10 to 100
anyData[0] = 100;
anyData[0] = "somethingggggggggggggggggggggg"

console.log(anyData[0])

