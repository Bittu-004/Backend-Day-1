const {sum,sub} = require("./second")

// IIFE 
// (function () {
// console.log("I'm second"); 

// function sum(a,b){
//     console.log(a+b);
// }

sum(9,5);
sub(4,2);
//})()   ye func aise aaya hai second.js se IIFE or ye private func h

console.log("I'm first");