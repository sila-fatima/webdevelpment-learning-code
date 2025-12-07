function add(b) {document.write(b)
    
}
function call(a) {add('arent you <br>')
    document.write(a)
    
}
function insertscripttag() {let script =document.createElement
    ("script")
   
   script.onload=call("yes i am")
   document.querySelector(".containar").before   
}
insertscripttag()