let email = document.querySelector("#loginEmail")
let password = document.querySelector("#loginPassword")
let loginBtn = document.querySelector("#logBtn1")

let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(email.value === "" || password.value === ""){
        alert("please fill alldata")
    }else{
       if(getEmail && getEmail.trim() === email.value && getPassword && getPassword.trim() === password.value){

            setTimeout( () =>{
                window.location ="index.html"
            } , 1500)
        }else{
            alert("wrong email or password")
        }
    }
})