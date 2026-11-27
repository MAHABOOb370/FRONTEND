//Ananmous
// function(){   
// }
// ()

//Named function
function Apple(){
    console.log("I am named function")
}
Apple()

//Function with expression
const ball = function(){
    console.log("Function with expression")
}
ball();

//Immediate Invoke function
(function (){
    console.log("IIf");
})()

//Arrow function
const arrow =()=>{
    console.log("I am arrow function")
}
arrow()

//Currying function
function mul (a){
    return function (b){
        return function (c){
            return a*b*c
        }
    }
}
console.log(mul(2)(5)(8))