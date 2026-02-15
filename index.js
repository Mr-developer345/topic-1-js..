// console.log("hello world")


// global scope pore code main acess krskte hain

// functional scope   function k andar access

// block scope jahan b curly braces {} lagengay access krskte hoon

// window main sirf var chalta hai let or const nahi chhaltay window main

// console.log(a)

// var a = 12;

// hoisting


// console.log(b)

// let a = 12;

// TDZ Temporal Dead Zone

// error reference error a is declare but not defined


// hoisting impact per type

// console.log(a)// yeh pehle iski waja se undefined ata hai

// var a = 12;

// var a = undefined;

// a=12; break

// practice question

// console.log(nm)

// var nm = "harsh"// understand the code


// var x = 1; // global
// {
//     var x =2; //global var kabhi braces ko respect nahi krta hai so yeh b global hai
// }
// console.log(x)
// output: 2

// let a = 10; //
// {
// let a = 20;
// console.log("inside:", a)
// }
// console.log("outside", a)

// common confusion

// if (true) {
//     var a = 1;
//     let b = 2;
// }
// console.log(a)
// console.log(b)

// var is not respect for {}. var is respect only functions and var is also a functional scope

// let is respect for {} so thats a reason it not working in outside the console..

// const person = {names: "harsh"} variable or object
// person.names = "sharma"; this is edit in object 
// person={}; this is not an good approach



