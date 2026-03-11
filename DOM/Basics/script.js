// this variable - diff variable for different conditions
// global - window

console.log(this);
// func - window

function abcd(){
    // console.log(this);
}
abcd();

// method - object

var obj = {
    name: function(){
        // console.log(this);  // this variable gives the object but if we use this.age it will give value 25
    },
    age:25,
    email: 'afjigwnfo'

}
obj.name();

// func inside method(es5) - window 

var obj2 = {
    sayName: function(){
        // console.log(this); // this gives value as object
        
        function childfunc(){
            // console.log(this); // this gives the value window
            
        }
        childfunc();
    },
    age:35
}
obj2.sayName();
// func inside method(es6) - object

var obj3 = {
    // sayName: function(){
    //     console.log(this) // this give the value object
    //     const child = () =>{
    //         console.log(this); // arrow function does not rebinds the value and give the value as object
        
    //     }
    //     child();
    // },
    sayAge: ()=>{
        // console.log(this); // this is in global scope the arrow function takes value from parent and parent is in global scope so the value is window for this 
    }

}
obj3.sayAge();
// constructor - new blank object

function add(){
    // console.log(this);
}
const ans = new add();
// event listener - that element on which event listener is applied

document.querySelector("button").addEventListener("click" , function(){
    // console.log(this);
    
})


//call applly bind - ways to call a function by taking the obj as this

const obj4 = {name:"swastik"}

function abcd(a,b,c){
    console.log(this,a,b,c);
}

// abcd.call(obj4,1,2,3);
// abcd.apply(obj4,[1,2,3]);
const later = abcd.bind(obj4);
// later();

// prototypal inheritance


//constructor function - which uses this and makes new objects using new 
function makeHuman(name,age,giveShauryaGaali){
    this.name = name;
    this.age = age;
    // this.giveShauryaGaali = giveShauryaGaali;
}

makeHuman.prototype.gaali = function(){
    console.log("Fuck you shaurya");
    
}

const human1 = new makeHuman("Swastik" , 19); // while calling a function(made using this) if new is used it makes a blank object
const human2 = new makeHuman("Shaurya" , 19);


// closures - a function which returns another function and uses a variable from parent function

function count(){
    var count = 0;
    return function(){
        count++;
        console.log(count);
        
    }
}

var fnc = count();

fnc();
fnc();


// event delegation - when we can handle elements for many diff event listener using one event listener

var parent = document.querySelector("#parent");

parent.addEventListener("click",function(details){
    if(details.target.id === "play"){
        console.log("play song");
        
    }else if(details.target.id === "pause"){
        console.log("pause song");   
    }
    
});


// hofs - higher order function - a function which accepts a func as parameter and/or returns a fucntion

function abcd(param){
    // return function(){} 
}

abcd(function(){});

// error handling - try catch

function divide(a,b){
    try{
        if(b===0){
            throw Error("Wrong")
        }
        console.log(a/b);
        
    }catch(err){
        console.log(err);
        
    }
}

divide(12,13);


// custom events

const evt = new Event("shit");

document.querySelector("button").addEventListener("shit",function(){
    alert("shit done");
})

document.querySelector("button").dispatchEvent(evt);