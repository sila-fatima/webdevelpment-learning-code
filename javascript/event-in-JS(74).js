let button= document.getElementById("btn")
button.addEventListener("click",()=>{confirm("do you want to change content")
    document.querySelector(".box").innerHTML=" i am an item"})
button.addEventListener("contextmenu",()=>{confirm("do you want to change content again")
    document.querySelector(".box").innerHTML=" i am a box"})
    //  there are many mouse event you can read them by the link given in video 74 or on chatgpt
    document.addEventListener("keydown",(e)=>{console.log(e.key)})
    // we write document instead of button because with button it will only work when we take our mouse to that e means event e.key means jo key hum press karahe hain wo show ho na ke pura function 
  

    // 
    function randomcolor(){let one = Math.ceil(Math.random() * 255);
let two = Math.ceil(Math.random() * 255);
let three = Math.ceil(Math.random() * 255);
return color = `rgb(${one}, ${two}, ${three})`}
setInterval(() => 
    {document.querySelector(".i").style.backgroundColor=randomcolor()
        document.querySelector(".box").style.color=randomcolor()
    
}, 1000);
// console.log(clearInterval(a))
// set interval applies a particular style or function multiple time and clear interval stops it similary timput work but it only apply anything single time and cleartimeout stops it
setTimeout(() => {document.querySelector(".t").style.backgroundColor=randomcolor()
    
}, 1000);