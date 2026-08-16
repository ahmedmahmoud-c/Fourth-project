let username = document.querySelector("#username")
let password = document.querySelector("#password")

let LBtn = document.querySelector("#log_in")

let getUN = localStorage.getItem("username")
let getP =localStorage.getItem("password")


LBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(username.value==="" || password.value===""){
        alert("please fill data")
    }else{
        if(getUN && getUN.trim() === username.value && getP && getP === password.value){
            setTimeout(() => {
                window.location="index.html"
            }, 1000);
        }else{
        alert("check data again")
           }
    }
})






// let username = document.querySelector("#username")
// let password = document.querySelector("#password")

// let btnLogin = document.querySelector("#log_in")

// let getUN = localStorage.getItem("username")
// let getP  = localStorage.getItem("password")

// btnLogin.addEventListener("click",function(e){
//     e.preventDefault()

//     if( username.value === "" || password.value ==="" ){
//         alert("fill data please")
//     }else{
//         if((getUN && getUN.trim() === username.value.trim()  &&  getP && getP === password.value)){
//             setTimeout(() => {
//                 window.location = "index.html"
//             }, 1000);
//         }else{
//             alert("wrong data u fill it")
//         }
//     }
// })









