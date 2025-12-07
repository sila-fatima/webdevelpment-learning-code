console.log('loop tutorial:loops are use when you want to repeaat a certain tast in your program')
                 //  FOR LOOP
let x=1
for (let z = 0; z < 50; z++) 
console.log(x+z)
// in this for statement first we are giving value to z that it is zero then it check the satement whether the condition is true is z less then 50 if yes it will execute console.log and print 1 in second step it is first assigning value 0 to z then it is going on third statement that is z++ which means it is plusing previous z value and current z value than goes to 2 statement to check the condition that it is either true than it will execute the console.log and it will keep doing it until the condition statement becomesa false
                        // For In Loop In An Object It Is Used To Print Only Keys Or Values Or Both
let obj = {name:'harry', 
    proffesion:'programaer',
    workplacelocation:'usa'}
for (const key in obj) {
    const element = obj[key];   
   
}
// think const as value
                      // FOR OF LOOP USE TO PRINT THE LETTER OF STRING OR ARRAY IN SEQUENCE
 let s= 'fatima'
 for (const d of s) {console.log(d)
    
 }  
//  WHILE LOOP just like for loop but for loop mein ek limit di jati hai while loop mein limit nhi hoti agr hum khud se limit na rakhein tou wo infinite times repeat hojaye ga
let i= 0
while (i<10) {console.log(i)
    i++;
    
}
// if i++ is not writtin it will print 0 infinite times
// DO WHILE LOOP work like while loop but while loop check the condition first then execute the result if the coindition is not true from start it wont print anything while as do while loop print first then check condition so even though the condition is falls from the start it will print something
let r= 3
do {
    console.log(r)
} while (r<0);
