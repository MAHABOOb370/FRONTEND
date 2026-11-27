//Literal
let stu = {
    sName:"Praveen",
    sId : 40,
    sPlace: "Banaganapalli"
}

stu.sPinCode = 518124

console.log(stu);
console.log(stu.sName)
console.log(stu.sId)
console.log(stu.sPlace)
delete stu.sPinCode
console.table(stu)


//New Keyword
let emp = new Object()
emp.eName = "Aswanth Shetty",
emp.eId = 630
emp.ePlace = "Bengalore"
console.log(emp)



//Constructor Function

function movie(mName,mId){
    this.mName = mName
    this.mId = mId
}
let m1 = new movie("KGF",1234)
console.log(m1);
let m2 = new movie("RRR",5678)
console.log(m2);







