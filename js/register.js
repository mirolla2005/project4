let FirstName = document.querySelector("#regFirstName")
let LastName = document.querySelector("#regLasName")
let email = document.querySelector("#regEmail")
let password = document.querySelector("#regPass")
let registerBtn = document.querySelector("#regBtn")

registerBtn.addEventListener("click", function(e) {
  e.preventDefault()

  if (FirstName.value === "" || LastName.value === "" || email.value === "" || password.value === "") {
    alert("please fill all data")
  } else {
    localStorage.setItem("FirstName", FirstName.value)
    localStorage.setItem("LastName", LastName.value)
    localStorage.setItem("email", email.value)
    localStorage.setItem("password", password.value)

    alert("Account created successfully")

    setTimeout(() => {
      window.location = "login.html"
    }, 1500)
  }
})