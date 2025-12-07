// console.log('exercise 11')
// //                                   FACTORIAL BY ARRAY AND REDUCE METHODE


// let c= Number(prompt('enter the number for factorial'))
// //  will take a number from ypou which you want the factorial of the number will be in string form so the number function will change the string into number
// function factorial(c) {let arr=Array.from(Array(c+1).keys())
//     // arr is a variable in which we are saying array.form keh array banado (array(c) .keys) c variable mein jo bhi numbers hain letters hai  wo lo aur un number ke index number se array banado we have wite +1 because index number starts with 0 and end on one number less so it means plus that numbeer as well in array
//   arr= arr.slice(1,)
// //   in this we are saying ke array ko slice kardo aur use pehle item ki jagah dusre se shru karo
//   arr=arr.reduce((a,b)=>{return a*b})
// // (a,b)=>{return a*b})in this we are making a function without giving any name or uwsing funcvtion statement aur is ka a b hai array ki pehli aur dusri items aur phir hum is pr reduce ka function klaga rhe hain  
    
//     alert(arr)
// }
// factorial(c)
// paste in html side because Node.js terminal dont support prompt



//                                                FACTORIAL BY USING FOR LOOp
function factorial(n) {
    let s=1
    for (let i = 1; i <= n; i++) {
        s=(s*i)
        
    }
    return s
    
}
v=factorial(3)
console.log(v)