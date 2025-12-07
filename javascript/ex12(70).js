let a= document.getElementsByClassName("box")
console.log(a)
a[0].style.cssText="background-color:red;color:aquamarine";
a[1].style.cssText="background-color:lightgreen;color:darkgreen";
a[2].style.cssText="background-color:yellow;color:orange";
a[3].style.cssText="background-color:pink;color:purple";
a[4].style.cssText="background-color:lightblue;color:darkblue";
// csstext is use to give multiple style to the element you cant give multiple style to an element without using it unlesss you write each statement seprately like this
let b= document.body.children[0].children[1].children
console.log(b)
b[1].style.backgroundColor="aquamarine"
b[1].style.color="red"

b[2].style.backgroundColor="darkgreen"
b[2].style.color="lightgreen"

b[3].style.backgroundColor="orange"
b[3].style.color="yellow"

b[4].style.backgroundColor="purple"
b[4].style.color="pink"

b[5].style.backgroundColor="darkblue"
b[5].style.color="lightblue"