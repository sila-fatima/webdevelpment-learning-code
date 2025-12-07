console.log('welcome to video 68');

let boxes = document.getElementsByClassName("box");
console.log(boxes);
boxes[4].style.backgroundColor = "red";
//  we use getElementsByClassName to get element selected by their class and then use index giving methode to chose any one
document.getElementById("yellow").style.backgroundColor="yellow"
//  we use this getElementById to select element by their ids
document.querySelector(".box").style.backgroundColor="green"
//  query selector apply to the first element of that name in html webpage if you want to apply style on all element you need to write querryselectorall and then use a  loop like this
// document.querySelectorAll(".box").forEach(e => {e.style.backgroundColor="red" because query selector all return collection of all element and it is not possible to apply style on them directly or you can use index number similarly tag selector and name selector work
    
// });
document.getElementsByTagName("p")[0].style.backgroundColor='purple'
document.getElementsByName("username")[0].style.backgroundColor="pink"
//  name selector is use to select the element with name attribute
let r= document.getElementsByTagName("div")
console.log(r)
let o=r[3].matches("#orange")
console.log(o)
//  matches check the css selector if the selector is true it will return true else false
let s=r[2].closest(".containar")
console.log(s)
//  check the clossest css selector in the wjhole html if the selector is found it will print that parent or grand parent or great grand parent  else return null
let f= document.querySelector(".containar").contains(r[4])
console.log(f)
//  contains check whether the element is inside the selector or is it the sselctor itself if one of the condition is true it return true else false but remember contains only check elements in dom mode not string
