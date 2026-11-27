let emp = [
    {
    eId : 101,
    eNmae : "anilkumar",
    eDesignation :"project manager"
},
{
    eId : 102,
    eNmae : "Talari",
    eDesignation : "Engineering Manager"
}]

console.log(emp);
console.log(JSON.stringify(emp));
console.log(JSON.parse(JSON.stringify(emp)));
