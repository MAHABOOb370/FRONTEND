async function x(){
    let data = await fetch("https://fakestoreapi.com/products")
    let finaldata =await data.json()
    let body = document.body
    let section = document.createElement("section")
    finaldata.map((value,index)=>{
        section.innerHTML += ` 
        <div class="card">
        <img src="${value.image_link}" height="200px" width="200px" alt="">
        <div class="title">${value.name}</div>
        <div class="price">${value.price}</div>
    </div>`
    })
        body.appendChild(section)
    }
x()