// variables are like containars in which you can store data if i.e number,stings,decimals etc
var a= 2
var b =5
var c="45"
console.log(a+b+5)
console.log(typeof a,typeof c )
{var a=55
    console.log(a+1)
}
console.log(a+1)
let a1=5
{let a1=50
    console.log(a1+1)}
console.log(a1)
// the variables cant start with numbers, like variable let is use the only difference is var is a global scop while as let is block means if in a different syntax we have given different value to a variable so if we are using let this different value will end with this syntax while if we are using let it wont end level scop
const d=3
let e=0
e=e+1
console.log(e)
// constant varriables doesnt allow you to change the data of variablesa at all so you cant write const d=2
//  d=d+1 but let and var allow you to do so but let wont let you redeclare it while as var allows you to do so

// primitive data types
let m="du"
let n=43
let o=true
let p=null
let q=undefined
console.log(typeof m,typeof n,typeof o,typeof p,typeof q)
// object
let z= {"name":"harry","workplace":"home","is he a worker":true}
console.log(z)
z.salaryprice='one lakh'
console.log(z)
z.salaryprice=1000000
console.log(z)