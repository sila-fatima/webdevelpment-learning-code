
async function getdata() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('data has been fetched');
    }, 1000);
  });
}

    
async function main(params) {
    

console.log('get data')
console.log ('data is being proccessed')
let data=await getdata()
console.log(data)
console.log('back to code')}
main()
//  in short await workjlike then jab hum promise mein then lagate hai tou matlab promise chaljaye uske baad age ka ka kaam karna same cheeze await karta hai pr iske;liye shart ye hai keh ise opehle ssync function ho
// async ka matlab ye hai line by line code ko chalate rehna agr koi cheez ziada time le bhi rhi hai tou use background mein chlate rehbna lekin code nhi rokna by default js yhi karta isliye async lagane ki koi khas zarorat nhi async tab lagayenge jab await use karenge
async function fetchdata(url) {let x =await fetch(url)
    let data = await x.json
    return data
}
fetchdata('https://jsonplaceholder.typicode.com/todos/1'
)
.then(data=>{
console.log(data)})