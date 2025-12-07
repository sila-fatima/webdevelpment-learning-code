let animal = {
    a: 'runs',
    b: 'eats'
};

let rabbit = {
    c: 'jumps',
    d: 'small'
};
// ab yahan pr hum ne do objects banaye hain pehle mein humne animal ki do qualities di hain aur dusre mein rabbit ki lekin animal wali qualities rabit mein bhi tou payi jati hain isliye hum rabbit ka protype animal ko bana denge jiske zarie animal ki sari key value rabbit ko miljayengi
 rabbit.__proto__ = animal;

console.log(rabbit.a)

// PAR OBJECT ORIENTED PROGRAMING KE LIYE HUMEIN CLASES ka use zarori hai
class Animal {
    constructor(name) {
        this.name=name
        
    }
    eats(){console.log(this.name+'is  eating')}
    jumps(){console.log(this.name+'is  jumping')}
    sits(){console.log(this.name+'is  sitting')}
    
}
let g= new Animal('bunny')
console.log(g.eats())
//  yahan par humne ek class bana di ab class ko use karke kabhi bhi naye object bana sakte hai aur inhein is mein mention properties de sakte hain ab sawal ye hai keh humein izafi propertie deni hoon class ke zariye tou inshort prototypee istemaal karne ka tareeqa in class
class Lion extends Animal{
    constructor(name){
        super(name)
    }
      jumps(){console.log(' i am  jumping')} 
      eats(){super.eats()
        console.log('meat')
      } 
      roar(){console.log(this.name+' is roaring')} 

}
// jab bhi hamein koi bhi cheez pehle se likhi huwi dubara likhni hogi tou hum supper keyword ka use karienge aur jab koi cheez change karni hogi tou use wapis se likhna padega 
let h= new Lion('happy')
console.log(h)
// h instanceof Lion
// true is ka matlab hai ke kiya l lion clas se bana hai  ya nhi  in simple word jab bhi ise iski class ya protype puchi jaye gi aur wo sahi hopgi tou ye truie return karega warna false
class User {

    constructor(name) {
      // invokes the setter
      this.name = name;
    }
  
    get name() {
      return this._name;
    }
  
    set name(value) {
      if (value.length <= 4) {
        alert("Name is too short.");
        
        
      }
      else{alert('name is long enough to accep')
        
        
      }
      this._name = value;
    }
  
  }
  
  let user = new User("Joh");
  console.log(user.name) 

  user.name='harry'
  console.log(user.name)

  
 
