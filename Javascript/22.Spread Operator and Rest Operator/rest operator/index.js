let fruits = ["apple","banana","cherry","dragonfruit","kiwi"]


let [a,b,...others] = fruits
console.log(a)
console.log(b)
console.log(others)



let stu = {
    sId : 100,
    sName : "mahaboob",
    sPlace : "nandyal",
    sClass : "10th class"
}

let {sId,sName,...otherss} = stu
console.log(sId)
console.log(sName)
console.log(otherss)