// 1.ternary operator

let a = 10;
let c= 2;
let b=(a>=5)? "True": "False" 
console.log(b)

// 2.division & Modulo
let d = a/c;
console.log(d);

// 3.function expression

function greet():void{
    console.log("hi")
}
greet()

// 4.parameter function

function add(a: number, b:number){
    let c:number = a+b
    console.log(c)
}
add(3,5)

// 5.Return function

function mark(a: number, b:number):number{
    let c:number = a+b
    return c;
}
console.log(c = mark(5,5));

// 6.Anonymus function

setTimeout(function ():void{
    console.log("This is anonymous function");
},2000);






