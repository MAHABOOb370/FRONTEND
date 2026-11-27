let a = [1,2,3]
let b = [4,5,6]

let c = a.concat(b)
console.log(c)


let d = [...a,...b]
console.log(d)

let e = [...b]
console.log(e)

let emp = {
    eid : 101,
    ePlace : "Nandyal"
}

let emp2 = {
    eName : "Mahaboob Basha",
    eDesig : "Team Manager"
}

let emp3 = {...emp,...emp2}
console.log(emp3);
