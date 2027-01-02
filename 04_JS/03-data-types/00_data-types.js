/*
There are 8 primitive datatypes in js and in js not need to explicitly declare datatype

number -> range is like 2^53
bigint -> used for big numbers liek stock market, or big website like facebook
string -> can be defined in single quote('') or double quote(""), prefer ("")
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