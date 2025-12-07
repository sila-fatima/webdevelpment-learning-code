document.querySelector(".main").innerHTML;
//  inner html will tell you the code written inide a particular element you can also change the inner html by just writing = and then just write your desire html like this
// document.querySelector(".main").innerHTML='i am a programmar'
document.querySelector(".main").innerText;
// the answer will be'i am a programmar'
// inner text help you to get the text writen inside the particular elemenmt not entire html
document.querySelector(".main").outerHTML;
//  outerhtml will tell you the html of that element as ell as the element inside it ssimilarly textcontrent work
document.querySelector(".main").textContent;
// will give you the text inside an element
document.querySelectorAll(".box")[1].nodeName;
// node name will tell you node wich ever will be before 
document.querySelector(".box").tagName;
//  tag name will tell you the element name
document.querySelector(".box").hidden;
document.querySelector(".box").hidden="true";
//  specially for hidden attribute you can check if element has hidden atrribute by using first line code and you can add hidden attribute by using second line code 
document.querySelector(".main").hasAttribute("style");
document.querySelector(".main").getAttribute("style");
document.querySelector(".main").setAttribute("style","display:inline");
document.querySelector(".main").removeAttribute("style");
// in this way you can check that an element have certain attribute or yu can remove or add or check the value of an attribute
document.querySelector(".main").attributes;
//  it will help you in getting all atrributes of a particular element
document.querySelector(".main").className;
document.querySelector(".main").classList;
//  classs name will give you the name of classes given to an element classs list also do the same thing but using class lisrt you can do these opertaion given under
document.querySelector(".main").classList.add("multi");
document.querySelector(".main").classList.remove("multi");
//  as it can be seen remove remove the class add adds a class
document.querySelector(".main").classList.toggle("yellow");
//  toggle men ek bar karo tou wo cheez ho dobara karo tou na ho 