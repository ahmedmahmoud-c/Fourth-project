let uInfo = document.querySelector("#userinfo")
let uname = document.querySelector("#name")
let dlinks = document.querySelector("#links")

if(localStorage.getItem("username")){
    dlinks.remove()
    uInfo.style.display = "block"
    uname.innerHTML = localStorage.getItem("username") + "&hearts;"
}


let logOutBtn = document.querySelector("#logout") 
logOutBtn.addEventListener("click",function(){
    localStorage.clear()
    setTimeout(()=>{
        window.location = "login.html"
    },1500)
})