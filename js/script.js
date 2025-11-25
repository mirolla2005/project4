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

    let allproducts = document.querySelector(".container-product")
    let products = [
        {
            id:1,
            title:"black watch",
            price:"$400",
            category:"watches",
            imageUrl:"images/0729a8dce1070e79691474a93b2fa325.webp"
        },
          {
            id:2,
            title:"golden earrings",
            price:"$200",
            category:"earrings",
            imageUrl:"images/1_4520164b-b698-4aad-ac27-25e9758eb18c.webp"
        },
          {
            id:3,
            title:"golden neckles",
            price:"$300",
            category:"neckles",
            imageUrl:"images/61XuJ0EpEmL._AC_UY1000_.jpg"
        },
          {
            id:4,
            title:"silver earrings",
            price:"$150",
            category:"earrings",
            imageUrl:"images/22408626288_1880691112-600x750.webp"
        },
          {
            id:5,
            title:"golden bracelet",
            price:"$400",
            category:"bracelet",
            imageUrl:"images/71v7G7aQPZL._AC_SL1050_.jpg"
        },
          {
            id:6,
            title:"silver neckles",
            price:"$200",
            category:"neckles",
            imageUrl:"images/images.jpeg"
        },
          {
            id:7,
            title:"dimond ring",
            price:"$2000",
            category:"ring",
            imageUrl:"images/cushioncutendlessengagementring1800_1600x.webp"
        },
          {
            id:8,
            title:"black watch",
            price:"$500",
            category:"watches",
            imageUrl:"images/me1162-fossil-watch-men-blue-dial-leather-strap-automatic-analog-grant_12.jpg"
        },
          {
            id:9,
            title:"bracelets",
            price:"$300",
            category:"bracelet",
            imageUrl:"images/product-image-935722077_1080x.webp"
        }
    ]
    function drawItem (){
        let y = products.map((item) => {
            return `
             <div class="product-contant">
        <div class="image">
          <img class="contant-img" src="${item.imageUrl}" alt="">
        </div>
        <div class="image-info">
          <h3 class="img-title">${item.title}</h3>
          <p class="product-price">${item.price}</p>
          <p class="product-categury">${item.category}</p>
          <i class="fas fa-heart" onclick = "addToFavorites(${item.id})"></i>
          <button class="product-btn bg-primary" onclick="addToCart(${item.id})">add to cart</button>
        </div>
      </div>
          
            `
        })//
           allproducts.innerHTML = y.join("");
    }
    drawItem ()

let  cartProductsDiv = document.querySelector(".cart-products div")
let badge = document.querySelector(".badge")

 
  let addedItem = localStorage.getItem("cartProducts") ? JSON.parse(localStorage.getItem("cartProducts")):[];
  if(addedItem){
    addedItem.map(item => {
      
      cartProductsDiv.innerHTML +=`<p>${item.title}   ${item.price}</p>`
    })
    badge.style.display = "block";
    badge.innerHTML = addedItem.length
  }
  
  if(localStorage.getItem("FirstName")){
    function addToCart(id){
        let choosenItem = products.find((item) => item.id === id)
        choosenItem.quantity = 1
       cartProductsDiv.innerHTML +=`<p>${choosenItem.title}   ${choosenItem.price}</p>
        <span class="span-user">-</span>
                <span></span>
                <span class="span-user">+</span>`

       
       addedItem = [...addedItem , choosenItem]
       localStorage.setItem("cartProducts" ,JSON.stringify( addedItem))

       let cartProductsLength = document.querySelectorAll(".cart-products div p")
       badge.innerHTML = cartProductsLength.length

    }
  }else{
     window.location ="login.html"
  }


   
    let shoppingCartIcon =document.querySelector(".shopping-cart")
    let cartProducts =document.querySelector(".cart-products")
    shoppingCartIcon.addEventListener("click", opencart)
    function opencart(){
         if(cartProductsDiv.innerHTML !=""){
             if(cartProducts.style.display=="block") {
            cartProducts.style="none"
          }else{
            cartProducts.style.display="block"
          }
         }
        }
        let favoriteItems = localStorage.getItem("favoriteProducts") ? JSON.parse(localStorage.getItem("favoriteProducts")):[];


let searchInput = document.querySelector(".sec1-input") 
|| document.querySelector("[id='exampleDataList sec1-input']");

let searchType = document.querySelector(".select-sec1");


searchInput.addEventListener("input", function () {

  let value = searchInput.value.toLowerCase().trim();

  if (value === "") {
    drawItem();
    return;
  }

  let filteredProducts;

  if (searchType.value == "1") {
    filteredProducts = products.filter(item =>
      item.title.toLowerCase().includes(value)
    );
  }

  
  else if (searchType.value == "2") {
    filteredProducts = products.filter(item =>
      item.category.toLowerCase().includes(value)
    );
  }

  displayFilteredProducts(filteredProducts);
});


function displayFilteredProducts(items) {
  let y = items.map((item) => {
    return `
    <div class="product-contant">
        <div class="image">
          <img class="contant-img" src="${item.imageUrl}" alt="">
        </div>
        <div class="image-info">
          <h3 class="img-title">${item.title}</h3>
          <p class="product-price">${item.price}</p>
          <p class="product-categury">${item.category}</p>
          <i class="fas fa-heart" onclick = "addToFavorites(${item.id})></i>
          <button class="product-btn bg-primary" onclick="addToCart(${item.id})">add to cart</button>
        </div>
      </div>
    `;
  });
  allproducts.innerHTML = y.join("");
}

function addToFavorites(id) {
    let product = products.find(item => item.id === id);
    let favoriteItems = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

   
    if (!favoriteItems.find(item => item.id === id)) {
        favoriteItems.push(product);
        localStorage.setItem("favoriteProducts", JSON.stringify(favoriteItems));
    }

   
}