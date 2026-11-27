// setTimeout(() => {
//     document.write("can u see me")
// }, 3000);

// setInterval(()=>{
//     document.write("thank you")
// },1000)



let person = {
    name: "Basha",
    address: {
        city: "Nandyal"
    }
};

let person2 = { ...person };

person2.name = "Mahaboob";

console.log(person.name);
console.log(person2.name);
person2.address.city = "Bengaluru";

console.log(person.address.city);
console.log(person2.address.city);