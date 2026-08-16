// var links = document.querySelector("#links")
// var uInfo = document.querySelector("#userinfo")
// var Nuser = document.querySelector("#name")

// if(localStorage.getItem("username")){
//     links.remove()
//     uInfo.style.display = "block"
//     Nuser.innerHTML = localStorage.getItem("username")
    
// }

let uInfo = document.querySelector("#userinfo")
let uname = document.querySelector("#name")
let dlinks = document.querySelector("#links")

if(localStorage.getItem("username")){
    dlinks.remove()
    uInfo.style.display = "block"
    uname.innerHTML = localStorage.getItem("username") + "&hearts;"
}


let logOutBtn = document.querySelector("#logout") 
logOutBtn.addEventListener("click" , function(){
    localStorage.clear()
    setTimeout(()=>{
        window.location = "login.html"
    },1500)
})
///////////////////////////////////////////////////

let allproducts = document.querySelector("#products")

let products =[
    {
        id:1,
        title: "RAM 16GB DDR4 ",
        title_content: "is the fourth generation of Double Data Rate technology, <br> offering faster performance and greater efficiency than previous RAM types.",
        imagesUrl:"Images/ram2.jpg",
    },
    {
        id:2,
        title: "ٌRTX 2060",
        title_content: "Manufacturer: NVIDI,Architecture: Turing,Release Year: 2019,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <br>Graphics Memory (VRAM): 6 GB GDDR6,CUDA Cores: 1920,<br>Memory Speed: 14 Gbps,Ray Tracing: Supported,",
        imagesUrl:"Images/Gpu2.jpg",
    },
    {
        id:3,
        title: "ASUS ROG STRIX B550-F",
        title_content: "Manufacturer: ASUS,BIOS Version: 3607,&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<br>CPU Cores: 8 ,RAM: 32 GB DDR4 ,Memory Speed: 3600 MHz  ",
        imagesUrl:"Images/mother11.jpg",
    },
    {
        id:4,
        title: "Intel Core i7-10700K",
        title_content: " Manufacturer: Intel,Cores: 8 , Threads: 16,TDP: 125 W,<br> Integrated Graphics: Intel UHD Graphics 630,Lithography: 14 nm",
        imagesUrl:"Images/cpu.jpg",
    },
]
function drawitems(){
    let y = products.map((items)=>{
        return `

        <div class="relative w-fit bg-gray-200 flex  gap-4 rounded border-[1px]  ">

              <div class=" size-40 "><img src="${items.imagesUrl}" class=" size-40  rounded-l "></div><!-- image -->

              <p class="w-fit tracking-wide inline-block pt-5" ><span class="font-bold">${items.title}</span> ${items.title_content}</p>

              <div class="">
                   
                  <button class="bg-gray-500 hover:bg-gray-900 px-4 py-2 rounded inline-block 
                  absolute right-1 bottom-1 hover:cursor-pointer hover:shadow-slate-300 hover:shadow-xl 
                  text-white transition-all duration-500" onclick="Addtocard(${items.id})">Add to cart</button>
 
                 <div class="">
                    <i class="fa-regular  fa-heart inline-block  hover:text-red-700  hover:cursor-pointer text-2xl rounded  absolute right-32 bottom-3  "></i>
                    <i class="fa-solid  fa-heart  inline-block hover:text-red-600  hover:cursor-pointer text-2xl rounded  absolute right-32 bottom-3  opacity-0 hover:opacity-100 transition-all duration-500 "></i>
                 </div>
 
              </div>
 
        </div>
        `
    })

    allproducts.innerHTML = y
}

drawitems()
let cartsproductsDiv = document.querySelector("#dropdown div")
let spancounter = document.querySelector("#counter") 


let additem = localStorage.getItem("ProductsInCarts") ? JSON.parse(localStorage.getItem("ProductsInCarts")) : [];
// let additem=[]

if(additem){
    additem.map( item =>{
        cartsproductsDiv.innerHTML += `<p>${item.title}</p>`
    })
    spancounter.style.display = "block"
    spancounter.innerHTML = additem.length
}

//  function Addtocard(id){
//      if(localStorage.getItem=("username")) {
//       let choosenitem = products.find((item)=> item.id === id)
//       cartsproductsDiv.innerHTML += `<p>${choosenitem.title}</p>`
//       additem =[...additem,choosenitem]
//       localStorage.setItem("ProductsInCarts" , JSON.stringify(additem))

//       let cartsproductsLength = document.querySelectorAll("#dropdown div p")
//       // console.log(cartsproductsLength.length)
//       spancounter.style.display ="block"
//       spancounter.innerHTML = cartsproductsLength.length   
//     }else{
//         setTimeout(() => {
//             window.location = "LogIn.html";
//         }, 1000);
//     }       
// }








function Addtocard(id) {

    if (localStorage.getItem("username")) {

        let choosenitem = products.find((item) => item.id === id);

        cartsproductsDiv.innerHTML += `<p>${choosenitem.title}</p>`;

        additem = [...additem, choosenitem];

        localStorage.setItem(
            "ProductsInCarts",
            JSON.stringify(additem)
        );

        let cartsproductsLength = document.querySelectorAll("#dropdown div p");

        spancounter.style.display = "block";
        spancounter.innerHTML = cartsproductsLength.length;

    } else {

        setTimeout(() => {
            window.location = "LogIn.html";
        }, 1000);

    }
}




///////////////////////////////////////////////////////////////////
let shoppingcarticon = document.querySelector("#listbtn")
let cartsProducts = document.querySelector("#dropdown")
shoppingcarticon.addEventListener("click", opencart)

function opencart(){
    if(cartsproductsDiv.innerHTML != ""){
       if(cartsProducts.style.display=="block"){
           cartsProducts.style.display="none"
       }else{
        cartsProducts.style.display="block"
       }
    }
}































