let a = [ 1,2,3,4,5]
console.log(a,typeof(a));

let b = a.map((value,index)=>value*5)
console.log(b)

Array.prototype.mymap = function(callback){
    let result =[]
    for (let i =0;i < this.length;i++){
        result.push(callback(this[i],i))
    }
    return result
}

let c = a.mymap((value,index)=>value*4)
console.log(c);
