"use strict";
// 1.ternary operator
let a = 10;
let c = 2;
let b = (a >= 5) ? "True" : "False";
console.log(b);
// 2.division & Modulo
let d = a / c;
console.log(d);
// 3.function expression
function greet() {
    console.log("hi");
}
greet();
// 4.parameter function
function add(a, b) {
    let c = a + b;
    console.log(c);
}
add(3, 5);
// 5.Return function
function mark(a, b) {
    let c = a + b;
    return c;
}
console.log(c = mark(5, 5));
// 6.Anonymus function
setTimeout(function () {
    console.log("This is anonymous function");
}, 2000);
