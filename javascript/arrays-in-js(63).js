console.log(' ARRAY TUTORIAL : arrays is collection of data in a single variable thos data can belong to any data type the data type of array is object')
let array = ['harry', 8, true, 6, 9]
console.log(array.length)
// tell you the number of item in array
console.log(array[3])
// you can print any item from array by giving index number
array[4] = 'aisha'
console.log(array)
// arrays are mutable you can change array
console.log(array.toString())
// will change the array to string
console.log(array.join(' or '))
// will join the array with the given word instead of ,
// console.log(array.pop())
// will remove the last thing o an array put writing it like this will give you last item only not string for whole string you need to write
array.pop()
console.log(array)
// console.log(array.push(2))
// will add a number in the end but writing it like this will tell you the lenght of array for knowing the whole string write it like this
array.push(2)
console.log(array)
// console.log(array.shift())
// will remove the first thing o an array put writing it like this will give you first item only not string for whole string you need to write
array.shift()
console.log(array)
// console.log(array.unshift(2))
// will add a number in the start but writing it like this will tell you the lenght of array for knowing the whole string write it like this
array.unshift(2)
console.log(array)
delete array[3]
console.log(array)
// will delete a certain item from array but it lenght remin same as a memory
let arr2 = ['saliha', 7, 8, 9, false]
console.log(array.concat(arr2))
//  will join two array but not permenantly change them
console.log(arr2.sort())
// will sort the array  in assending way if there are multiple data type it will show num then boolean then string
console.log(arr2.reverse())
//  will reverse the array
console.log(arr2.slice(0, 1))
//  will give yiou a particular part of array
console.log(arr2.splice(1, 2, true, 10))
console.log(arr2)
// will remove the particular item of string you can also add another thing in its place


// LOOPS IN ARRAY
let a = [2, 8, 'i', 'k']
a.forEach((Value, index, a) => {
    console.log(Value, index, a)

});
// for each loop will print any item its index and whole array or you can print any one of them
for (const b of a) {
    console.log(b)

}
// for of print each item seperately
let w = [1, 90, 78]
let newarray = w.map((e, index, array) => {
    return e * 2
})
console.log(newarray)

// if you wnt to make new array from the existing one you use map function
console.log(w.filter((e) => { if (e > 10) { return true } else { return false } }))
// if you want to filter a data from an array you use filter function
function sum(a,b) {return a+b
    
}
console.log(w.reduce(sum))
// in short reduc will apply operator on two value and then apply the operator on result of two value and third value and so on

let e = 'diana';

let f = Array.from(e);
console.log(f); 



//  will change anything in array




