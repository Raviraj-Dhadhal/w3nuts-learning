console.log(2 > 1); // true
console.log(2 >= 1); // true
console.log(2 < 1);  // false
console.log(2 == 1);  // false // == used for equal to
console.log(2 != 1);  // true // != used for not equal to

console.log("2" > "1") // true (in string also it give same result as number)
console.log("2" < "1") // false

// problem: when you don't compare two same data type

console.log("02" >  1);  // it give true as output but sometimes it don't give predictable output so use same data-type during comparison

// now, typescript don't allow you to compare two different datatype 

console.log(null > 0) // false
console.log(null < 0) // false
console.log(null == 0) // false
console.log(null >= 0) // true   // you cans ee not predictable result due to two diff datatype

// reason is equality check (==) and comparison (>,<,<=,>=) works differently
// comparison convert null to number, treating it as 0

console.log(undefined > 0);  // false
console.log(undefined < 0);  // false
console.log(undefined == 0); // false
console.log(undefined >= 0); // false


// === used for strict checking means not only your value but your data-type getting checked

console.log("2" === 1) // false