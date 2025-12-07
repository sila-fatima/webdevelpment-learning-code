console.log("promise function");

let prom1 = new Promise((resolve, reject) => {
     setTimeout(() => {let a= Math.random()
        
        if (a > 0.5) {
            resolve("this number is supported");
        } else {
            reject("this number is not supported");
        }
    }, 1000);
});
let prom2 = new Promise((resolve, reject) => {
    setTimeout(() => {let a=Math.random()
        
        if (a > 0.2) {
            resolve("this number is also supported");
        } else {
            reject("this number is also not supported");
        }
    }, 1000);
    });
let prom3=Promise.all([prom1,prom2])
prom3.then((a)=>{console.log(a)}).catch((err)=>{console.log(err)})
//  promise .all lagane se dono promise jab resolve ya reject honge tanbhi dono show honge jabke agr ek reject aur ek resolve hoga tou sirf reject wala hi show 
let prom4=Promise.allSettled([prom1,prom2])
prom4.then((a)=>{console.log(a)}).catch((err)=>{console.log(err)})  
//  jab ke promise.all settelled lagane se dono show honge ye faraaq nhi padega ke konsa resolve huwa konsa reject
let prom5=Promise.race([prom1,prom2])
prom5.then((a)=>{console.log(a)}).catch((err)=>{console.log(err)})  
//  promise .race se jo promise sb se pehle work karegi doesnt matter reject hoti hai ya resolve uska outcome dikhaiga
let prom6=Promise.any([prom1,prom2])
prom6.then((a)=>{console.log(a)}).catch((err)=>{console.log(err)})  
//  promise . any : agr multiple promises hain tou un promise mein se jo promise sb se pehle resolve hogi usska outcome show karegs aur agr koi bhi resolve nhi huwi tou ye ek agregate error throw karega
Promise.resolve("Hello").then(a=> {
  console.log(a);  // Output: Hello
});
Promise.reject("Error occurred").catch(error => {
  console.log(error);  // Output: Error occurred
});
// if you want to creat an already rejected or resolve promise use this