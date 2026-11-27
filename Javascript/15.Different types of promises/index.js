let a = Promise.resolve("sucess")
console.log(a)

let b = Promise.reject("Failed")
console.log(b);

let p1 = Promise.resolve("pass1")
let p2 = Promise.resolve("pass2")
let p3 = Promise.reject("Fail")
let p4 = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("pass4")
    },3000)
})

Promise.all([p1,p2])
.then((res)=>console.log(res)
)

Promise.allSettled([p1,p2,p3])
.then((res)=>console.log(res))

Promise.any([p1,p2,p3])
.then((res)=>console.log(res))

Promise.race([p3,p4])
.then((res)=>console.log(res))

// Promise.resolve()
// a.then((res)=>console.log(a))