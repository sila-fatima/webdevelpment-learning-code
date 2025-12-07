console.log('FUNCTION IN JS : function are use to write the same copde again and again wiout repeating the whole code');
function yourself(name) {console.log('hey my name is '  + name);
    console.log(name +' is 14 years old')
    console.log(name +'study cs in college')

    
}
yourself('amna')
// after name we give the name to the function and in bracket we give a variable like in ehich we put our data
function sum(a,b=1) {return(a+b)
    
}
// you can also give default value to a parameter by =  even you didnt give any argument for that prameter it will just its defaul value reminder if you didnt give argument and also didnt save its default value it will throw an error
a=sum(9,2)
b=sum(5,4)
c=sum(2)
console.log('the result of my two test is:', a)
console.log('the result of my two test is:', b)
console.log('the result of my two test is:', c)
// console.log('the result of my two test is' sum)
//  if you want to again print the sum you can do this because when you put function it has alredy print ones so to deal with this we use return key with the use of which our result doesnt print it just get store and you can print it by puting the function in any varoiable


// arrow function with the help of arrow function you can make a variable as function then you dont need to use return key and make it variable etc etc
let fun1=(e)=>{console.log ('i am an arrow function ',e)}

fun1(34);
