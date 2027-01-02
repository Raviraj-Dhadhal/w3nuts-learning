/*
imagine, someone come to your website and now you want them to fill your form and 
you need to save the data, now how will you store that data? using variables.

So, variables are like container used to store information
*/

const accountId = 134
let accountEmail = "abc@gmail.com"
var accountPassword = '456'
accountCity = "rajkot"
let accountState; // You can assign let without initializing, it will give undefined as output

// accountId = 2  // use ctrl+/ for comment

// console.log(accountId); //vs code shortcut, use log+tab for console.log
// node 04_JS/02-variables/00_variables.js to run this file
// you will get TypeError: Assignment to constant variable.

accountEmail = "abc@jkl.c"
accountPassword = '89'
accountCity = "ahemdabad"

// you can use console.table for multiple thinsg to be printing at a same time instead of writing console.log() one by one
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
Here, We written let means variable is declared and memory is occupied for that variable
*/

/*
Scope means "{}" (curly braces) 

in javascript you can use const for literals(fixed values)
while let and var used for variables
in ES6(2015) const and let introduced before that only var is used, now var is used less or rarely

so before ES6, javascript not work on basis of block of scope
so if I declare one variable using var and then in any function i use that variable so now it will get updated

let removes the problem of scope

var is global scope while let, const are block scope or functional scope
*/

/*
Javascript allow you to identify variable without using keyword but that method is not good practice
eg., accountCity = "rajkot"
*/

