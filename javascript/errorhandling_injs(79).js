//  kabhi kabar hum jan buch ker js mein error throw karwate take humein hamari galti maloom hojaye kuch is tarah se
let a = prompt('enter your first number')
let b = prompt('enter your second number')


//  parseInt string into integer
//  lekin agr koi user in prompt mein number ki jagah string dal de tou yeh parseInt ka function inhein recognize nahi karsakta as a number
//  isliye hum khud error throw karte hain

if (isNaN(parseInt(a)) || isNaN(parseInt(b))) {
    throw SyntaxError('pass a number')
}

let sum = parseInt(a) + parseInt(b)
// isi tarah agar hum jaan bucjh kr error ko rokena chahaien tou kuch is tarah se karenge yeh error catch synchronic js ke function ke sath ni chalega
function main(params) {

    try {
        console.log('the sum of your number is', sum * x)
        return true

        

    } catch (error) {
            console.log("error is found")
        return false}
            
    finally { console.log("code is finished") }
    
}
main()
//  ek aur concrept hota hai finally ak jab hum kisi function mein catch or throw istemal karte hai aur iska result return karate hai tou return ke bad wala code nho chalta use chalane ke liye hum finally use karte hai