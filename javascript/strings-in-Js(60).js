console.log('strings: strings are immutable thet cant be changed you can apply fuction and properties to change it temporarily but you can never change strings ')
let a = 'diana'
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
// by giving index number you can print any letter of string in programming index no start with 0
console.log(a.length)
// lenght tell you the total number of letters in string 
console.log(a.toUpperCase())
// uppercase is a function after writing function you need to put bracket while lenght is a property and for property you dont brackets
let name='saima'
let college='pchs'
console.log(`i am ${name} i study in ${college}`)
// these ${``} are tempelate litereal these are made for easiness di instead of writing console.log('i am '+name+ 'i studt at' + college )you can just write these
console.log('hello\'word')
// console.log('hello'msword') if you write it like this it may through error to get rid from it you need to write\ escapee seqence which will ignore the inverted coma in between or you can just write it with double quotation 
console.log('hello \nword')
// \n will start a new line
console.log('hello \t word')
// \t will creat space between words
    console.log('hello \r word')
// \r will overwrite the next word and print it
console.log(a.replace('di','ni'))
// by using replace you can replace the letter of string
console.log(a.concat(  name, college, 'asd'))
// by using concat function you can aqdd other variable + other string in a variable
console.log(a.slice(1,4))
console.log(a.slice(1))
// by slicing yu give a limit of letters you want from a string the end value doesnt include in slicing only first will if you didnt write the ending value it will give the whole of remaining string 
let c= '      hamid'     
console.log(c)   
console.log(c.trim())
// trim will remove all the extra spaces from the start
console.log(a.charAt(1))
// will tell you the letter on the particular string
console.log(a.indexOf('i'))
// will tell you the index of particular letter
console.log(a.startsWith('d'))
console.log(a.endsWith('n'))
// will give you answer in true or false



