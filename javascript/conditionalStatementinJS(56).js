// js operators 
let a = 3
let b = 2
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a ** b);
// means power
console.log(a % b);
// means the reminder
// assignment operators
a += b
// means make a= a+b
console.log(a)
a -= b
// means make a= a-b
console.log(a)
a *= b
// means make a= a*b
console.log(a)
a /= b
// means make a= a/b
console.log(a)
a %= b
// means make a= a%b
console.log(a)
a **= b
// means make a= a**

console.log(a)
// comparsion operators
let c = 5
if (c == 5) { console.log(true) }
else { console.log(false) }
// == means equal to  
if (c != 5) { console.log(true) }
else { console.log(false) }
// != means equal to  
if (c === '5') { console.log(true) }
else { console.log(false) }
// === means equal to and check the type of data as well  
if (c !== 5) { console.log(true) }
else { console.log(false) }
// !== means equal to and check the type of data as well 
let e = 7
let f = 8
let i = e > f ? (e - f) : (f - e)
console.log(i)
// // ? refers to writing  if else in one line so this statement means
// if (e > f) {
//     let i = e - f
//     console.log(i)
// }
// else {
//     let i = f - e
//     console.log(i)
// }

// logical operator
let z = 5
let x = 9
let y = 5
if (z == y && z != x) { console.log('&& just like and in excel is use when both logics are true so both logics are true') }
else { console.log('&& just like and in excel is use when both logics are true so both logics are not true') }
if (z != y || z != x) { console.log('|| just like or in excel is use when anyone logics are true so one logics is true') }
else { console.log('|| just like or in excel is use when anyone logics are true so not even one logics are not true') }
if (!z == 5) { console.log('! just like not in excel print opposite result result so it will print false') }
else { console.log('! just like not in excel print opposite result result so it will print true') }



// conditional statements
if ((a - 2) > b) { console.log('i am greater') }
else { console.log('i am not greater') }
// you can give multiple if values by uing else if
let age = 2
if (age == 18) { console.log(' you are not under age') }
else if (age >= 18) { console.log('you are an adult') }
else if (age <= 10) { console.log('you are minor') }
else { console.log(' you are under age') }
