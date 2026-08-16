// let ProductsInCarts = localStorage.getItem("ProductsInCarts")
// let allproducts = document.querySelector("#products")


// if(ProductsInCarts){
//     let item = JSON.parse(ProductsInCarts)
//     drawcartproducts(item)
// }


// function drawcartproducts(products){
//     let y = products.map((item)=>{
//         return `
//         <div class="relative w-fit bg-gray-200 flex  gap-4 rounded border-[1px]  ">

//               <div class=" size-40 "><img src="${item.imagesUrl}" class=" size-40  rounded-l "></div><!-- image -->

//               <p class="w-fit tracking-wide inline-block pt-5" ><span class="font-bold">${item.title}</span> ${item.title_content}</p>

//               <div class="">

//                   <button class="bg-gray-500 hover:bg-gray-900 px-4 py-2 rounded inline-block 
//                   absolute right-1 bottom-1 hover:cursor-pointer hover:shadow-slate-300 hover:shadow-xl 
//                   text-white transition-all duration-500" onclick="Removefromcart(${item.id})">Remove from cart</button>

//               </div>
 
//         </div>
//             `
//     })
//     allproducts.innerHTML = y
// }






let ProductsInCarts = localStorage.getItem("ProductsInCarts");
let allproducts = document.querySelector("#products");

if (ProductsInCarts) {
    let item = JSON.parse(ProductsInCarts);
    drawcartproducts(item);
}

function drawcartproducts(products){
    let y = products.map((item)=>{
        return `
        <div class="relative w-fit bg-gray-200 flex  gap-4 rounded border-[1px]  ">

              <div class=" size-40 "><img src="${item.imagesUrl}" class=" size-40  rounded-l "></div><!-- image -->

              <p class="w-fit tracking-wide inline-block pt-5" ><span class="font-bold">${item.title}</span> ${item.title_content}</p>

              <div class="">

                  <button class="bg-gray-500 hover:bg-gray-900 px-4 py-2 rounded inline-block 
                  absolute right-1 bottom-1 hover:cursor-pointer hover:shadow-slate-300 hover:shadow-xl 
                  text-white transition-all duration-500" onclick="Removefromcart(${item.id})">Remove from cart</button>

              </div>
 
        </div>
            `
    })

    allproducts.innerHTML = y.join("");
}


function Removefromcart(id) {

    let products = JSON.parse(localStorage.getItem("ProductsInCarts")) || [];

    // نشيل المنتج اللي الـ id بتاعه مطابق
    products = products.filter((item) => item.id !== id);

    // نحدث الـ localStorage
    localStorage.setItem("ProductsInCarts", JSON.stringify(products));

    // نعيد رسم المنتجات
    drawcartproducts(products);
}




















