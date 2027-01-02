let score = "33";

console.log(typeof(score));

// now, this is string datatype but i want to use number datatype for my backened operation

let valueInNumber = Number(score) // we use Number, String(first letter capital) when doing type conversion

console.log(typeof(valueInNumber));

// now what if i write string ? will it convert?

let name = "abc"
let nameInNumber = Number(name);
console.log(nameInNumber)  // output is NaN (Not a Number)

// javascript has no strict checking that's why people use typescript

// now what if input is null?

let city = null
let cityInNumber = Number(city);
console.log(cityInNumber)  // output is 0

// now what if input is undefined?

let pass = undefined
let passInNumber = Number(pass);
console.log(passInNumber)  // output is NaN

// now what if input is boolean?

let grade = true
let gradeInNumber = Number(grade);
console.log(gradeInNumber)  // output is 1 for true, 0 for false

// now let's converse number to boolean

let isLog = 1
let boolIsLog = Boolean(isLog)
console.log(boolIsLog)  // output: true, if isLog=2 then also true...

// now let's converse empty string to boolean

let isLogg = ''
let boolIsLogg = Boolean(isLogg)
console.log(boolIsLogg)  // output: false

// now let's converse string to boolean

let isLogged = 'abc'
let boolIsLogged = Boolean(isLogged)
console.log(boolIsLogged)  // output: true

// now let's converse number to string

let marks = 33
let stringOfMarks = String(marks)
console.log(stringOfMarks)  // output: 33
console.log(typeof stringOfMarks); // output: string