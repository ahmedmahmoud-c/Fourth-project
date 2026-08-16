// let username = document.querySelector("#username")
// let email = document.querySelector("#email")
// let password = document.querySelector("#password")

// let RBtn = document.querySelector("#Sign_up")

// RBtn.addEventListener ("click" , function (e){
//     e.preventDefault()
//     if (username.value==="" || email.value==="" || password.value ===""){
//         alert("please fill data")
//     } else {
//         localStorage.setItem("username" , username.value);
//         localStorage.setItem("email" , email.value);
//         localStorage.setItem("password" , password.value); 

//         setTimeout ( () => {
//             window.location = "login.html"
//         } , 1000)
//     }
// })


let username = document.querySelector("#username")
let email    = document.querySelector("#email")
let password = document.querySelector("#password")

let btnRegister = document.querySelector("#Sign_up")

btnRegister.addEventListener("click" , function(e){
    e.preventDefault()

    if(username.value==="" || email.value==="" || password.value===""){
        alert("fill data please")
    }else{
        localStorage.setItem("username",username.value)
        localStorage.setItem("email",email.value)
        localStorage.setItem("password",password.value)

        setTimeout(() => {
        window.location = "LogIn.html" 
        }, 1000);

    }
    
})
























