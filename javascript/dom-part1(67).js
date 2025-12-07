console.log('hello word');
document.body.childNodes;

// CHILDNODES MEANS ALL THE THING PRESENT IN IT TEXT MEANS THE SPACE YOU HAVE GIVEN BY USING ENTER THERE ARE EVEN COMMENT NODE WHICH WILL COME WHEN YOU HAVE GIVEN COMMENT

document.body.childNodes[1];
let cont = document.body.childNodes[1];
console.log(cont.firstChild);
console.log(cont.firstElementChild);

// IF YOU DONT WANT ALL THE CHILDNODES YOU CAN PRINT ANY ONE BY GIVING INDEX NUMBER or by just giving last or first child BUT IF YOU GIVE FIRST AND LAST CHILD AND YOU HAVE GIVEN SPACES IN YOUR CONTENT SO IT WILL RETURN TEXT SO IN ORDER TO ACESS FIRST OR LAST ELEMENT YOU NEED TO WRITE FIRST OR LAST ELEMENT CHILD


let a=document.body.childNodes[1].childNodes;
console.log(a);
// AGAR PARENTS KE CHILD KE ANDAR KE CHILDNODES MALOOM KARNE HO TOU IS TARAH SE LOIKH SAKTE HAI IF YPU ONLY WANT ELEMENTS NOT THIS EXTRA STUFF THAN JUST WRITE CHILDREN INSTEAD OF CHILDNODES document.body.childNodes[1].chilDREN*/

let c = document.body.childNodes[1];
c.lastElementChild.style.backgroundColorcolor="green";
c.firstElementChild.style.color="black";

// IN THIS WAY YOU CAN APPLY STYLE ON IT 


// IF YOU WANT TO ACESS PARENT ELEMENT BY USING CHILD ELEMENT THAN WRITE cont.lastElementChild.parrentelement isi tarah se azo bazo wale elements ko acceass karne ke liye hum likh saakte hai nextelementsibling previouselementsibling agar hum element nhi likhein ge tou ye nodes deka jo keh text,comment,element kuch bhi ho sakta hai