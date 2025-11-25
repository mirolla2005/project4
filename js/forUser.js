let userInfo = document.querySelector(".user-info")
let userData = document.querySelector("#user")
let headerBtns = document.querySelector(".header-btns")

    if(localStorage.getItem("FirstName")){
        headerBtns.remove()
        userInfo.style.display = "flex"
        userData.innerHTML = "Hello, " + localStorage.getItem("FirstName")
    }
    let logOutBtn = document.querySelector(".logout-btn")
    logOutBtn.addEventListener("click", function(){
      localStorage.clear();
      setTimeout(() => {
        window.location ="login.html"
      }, 1500)
    })


    