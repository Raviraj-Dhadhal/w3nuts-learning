/*
There are 8 primitive datatypes in js and in js not need to explicitly declare datatype

number -> range is like 2^53
bigint -> used for big numbers liek stock market, or big website like facebook
string -> can be defined in single quote('') or double quote("") or backticks(``), prefer ("")
boolean -> true, false
null -> in js it is data-type, also it is stand-alone value
undefined -> value is not defined
symbol -> used in finding uniqueness(more use in react)
object
*/

/*
Difference between null and undefined

null is representation of empty value while undefined means value is not assigned but can be later

eg., let city = null; // means it is not undefined, it is empty
     let city;        // means it is undefined not empty

imagine you ask your balance in atm and for some reaosn it can't process your request 
so what if it sends 0, not right practice
so we will use null it means request is not fulfilled yet
*/

console.log(typeof "abc");

console.log(typeof null)  // output: object
console.log(typeof undefined)  // output: undefined

/*
2 types of data-types

i) primitive (total 7): number, bigint, boolean, string, symbol, null, undefined
ii) non-primitve (reference data type) : Objects, Arrays, Functions, Date, Map, Set, Regular Expressions

this difference is on basis of how you stored the data in memory and how can you access it

- primitive types are call by values means whenever you copy them from somewhere you doon't recieve actual
memory reference you get copy of it and it is seperate then original so if you do changes it will not affect original

- in non-primitive type reference directly get allocated in memory
*/

/*
JS is dynamic language as there is no need to define data-type and you can change variable at runtime and easily reassigned later
*/

console.log(typeof NaN) // output: number
console.log("Hello" * 5); // output: NaN
console.log(10 / 0); // output: Infinity
console.log(-10 / 0); // output: -Infinity
console.log(0 / 0); // outpput: NaN

// Infinity, -Infinit, NaN are Special Numeric Values
// Use Number.isNaN() to check whether a value is actually NaN.

const id = Symbol('123')
const accountid = Symbol('123')

console.log(id) // output: Symbol(123)
console.log(accountid) // output: Symbol(123)

console.log(id === accountid) // false (value is not same as symbol give unique value)

const bigNumber = 413685358568535n
console.log(typeof bigNumber)     // put n at back if you want bigint as type

// Array (use [] square braces)

const heroes = ["Shaktiman", "ironman"]  // it give "object" using typeof as 
// arrays are technically a specialized type of object, not a separate primitive data typ w

// object (use {} curly braces)

let myObj = {
     name: "a",
     age: 2,
}

// function (treat as many ways, below as a variable, function(){})

const myFunction = function(){    // it give function as data-type but it called object function
     console.log("Hello")
}

// use typeof for finding data-type

console.log(typeof heroes)     // object
console.log(typeof myObj)      // object
console.log(typeof myFunction) // function

// All non-primitve are techhnically specialized type of object

// *****************************

// stack -> Primitve data type     -> you will get copy of declared variable
// heap  -> Non-Primitve data type -> you will get reference of originial value


let myName = "abc";
let yourname = myName;
yourName = "bcd";

console.log(myName);   // output: abc
console.log(yourName); // output: bcd

// here, what happened yourName don't recieve the myName as actual but yourName recieved coopy of myName that got override easily

let userOne = {
     userName: "hjk",
     userId: 1,
}

let userTwo = userOne; 
// you are recieving reference directly not the copy so if you change it will be shown in both

userTwo.userId = 2;

console.log(userOne);
console.log(userTwo);

// both recieve updated userId

// reference : Chai aur code, stack and heap in js