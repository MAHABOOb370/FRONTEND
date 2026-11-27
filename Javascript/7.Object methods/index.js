let emp ={
    eName:"Mahaboob",
    eId:123,
    ePassword:"45678"
}

//Object.freeze(emp)
// Object.freeze(emp)
Object.seal(emp)

emp.eName = "Mahaboob basha"
emp.eSal = 75000

console.log(Object.keys(emp));
console.log(Object.values(emp));
console.log(Object.entries(emp));
console.log(Object.isFrozen(emp));

