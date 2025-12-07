(function sum(params) {let a= 5
    let b= 9
    console.log(a+b)
    
})()
//  ye akhir ke ird gird ke brackets aur end ke brackets ko iife kehte hain matlab function likthe hi kaam kar jaye ga is ko alag se name le kr call karne ki zarorat nhi
 let [a,b]=[1,2]
console.log(a,b) 
//  is tarah hum array ke zariye ek sath multiple variable ko multiple values assign karsakte hain lekin humein agr isi methode ke zariye kisi bhi variable ko ek sath ek se ziada values asign karni ho tou hum ye kareinge
let[x,y,...z]=[1,2,3,4,5,6]
console.log(x,y,z)
// in ... ke zarie z ko bachi huwi sari value asign hogai agr ye nhi hota tou z ko sirf 3 value asign hoti aur baqi sab bagai variable ke reh jati 
// let[x,y,z]=[1,2,3,4,5,6]
// console.log(x,y,z)
let obj= {name:'sila',
    class:4,
    age:11
}
//  to print any key value from the object do this
let{name,age}=obj
console.log(name,age) 
function multiply(a,b,c) {
    return(a*b*c)
    
}
let arr2 =[5,5,5]
console.log(multiply(arr2[0],arr2[1],arr2[2]))
//  to get rid from this much line you can usse just spread syntax...arr2 it spread the array by itself if you spread arr in an onbject its key became its index number
console.log(multiply(...arr2))
let obj2={...arr2}
console.log(obj2)


