let value = 3;
let negValue = -value;
console.log(negValue); // output: -3

console.log(2+2)   // 4
console.log(2-2)   // 0
console.log(2*2)   // 4
console.log(2/2)   // 1
console.log(2**3)  // 8, ** is for power
console.log(2%2)   // 0, % is for remainder called modulo

let str1 = "hii"
let str2 = " Good morning"
let str3 = str1 + str2;
console.log(str3)  // output: hii good morning

// string joining called Concatenation

// Probelms

console.log("1" + 2); // output: 12
console.log(1 + "2"); // output: 12

console.log("1" + 2 + 2); // output: 122
console.log(1 + 2 + "2"); // output: 32 !!!!!!!!!!!

// this happened due to ECMA guidelines mentioned on tc39.es website you can read the guidelines
// read tc39.es when you want to build your own broswer otherwise read MD5
// this looks good in question or challenges or reels as in real world people don't write things like this

console.log(true); // output: true
console.log(+true); // output: 1
// console.log(true+); // Error

console.log(+"") // output: 0

// this happened bcoz earlier in conversion we understand true became 1 in number and using + sign will
// tell broswer it is incrementing. so it is converse in number and hwo much increment not defined so it will give 1 similar for string

// ++ is called incremnet operator

let counter = 100;
counter++;
console.log(counter); // output: 101

let con = 100;
++con;
console.log(con);  // output: 101

// Postfix increment : increment operator increments and returns the value before incrementing.

let x = 3;
const y = x++;
// x is 4; y is 3

let x2 = 3n;
const y2 = x2++;
// x2 is 4n; y2 is 3n

// Prefix increment : increment operator increments and returns the value after incrementing.

let xx = 3;
const yy = ++xx;
// xx is 4; yy is 4

let x1 = 3n;
const y1 = ++x1;
// x1 is 4n; y1 is 4n