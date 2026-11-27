let a = [1,2,3,4,5]
console.log(a)

let b = a.push(6,7,8,9)
console.log(a,typeof a)

let c = a.pop()
console.log(a)

let d= a.unshift(0)
console.log(a)

let e = a.shift()
console.log(a)

let numbers = [100,200,300,400]
let f = numbers.map((value,index)=>console.log(value))

let g = numbers.map((value,index)=>value*2)
console.log(g)

let h = numbers.filter((value,index)=>value>200)
console.log(h)

let i = numbers.find((value,index)=>value>200)
console.log(i)

let k = numbers.some((value,index)=>value > 300)
console.log(k)

let l = numbers.every((value,index)=>value > 50)
console.log(l)

for(const key in numbers){
    console.log(key);
}

for(const key of numbers){
    console.log(key);
}

let m = numbers.forEach((value,index)=>console.log(`${value}===${index}`))
let mm = numbers.map((value,index)=>console.log(`${value}===${index}`))

let n = numbers.map((value,index)=>value*2)
console.log(n)

let nn = numbers.forEach((value,index)=>value*2)
console.log(nn)

let o = numbers.reverse()
console.log(o)

let p = numbers.join()
console.log(p)