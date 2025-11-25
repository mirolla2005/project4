let cartProducts = localStorage.getItem("cartProducts")
let allproducts = document.querySelector(".container-product-user")
let totalPrice = document.querySelector("#total-price")

if(cartProducts){
    let item = JSON.parse(cartProducts)
    drawCartProducts(item)
}


function updateTotalPrice(items){
    let price = 0;
    items.forEach(item => {
        price += Number(item.price.replace("$",""));
    });
    totalPrice.innerHTML = price;
}

function drawCartProducts(items){
    let y = items.map((item) => {
        return `
         <div class="product-contant-user">
            <div class="image-user">
                <img src="${item.imageUrl}" alt="">
            </div>
            <div class="image-info-user">
                <h3 class="img-title-user">${item.title}</h3>
                <p class="product-categury-user">${item.category}</p>
                <p class="product-price-user">${item.price}</p>
                <span class="span-user">-</span>
                <span>0</span>
                <span class="span-user">+</span>
                <button class="product-btn-user bg-danger" onclick="removeFromCart(${item.id})">remove from cart</button>
            </div>
         </div>
        `
    });

    allproducts.innerHTML = y.join("");

    
    updateTotalPrice(items);
}

function removeFromCart(id){
    let updatedCart = JSON.parse(localStorage.getItem("cartProducts")).filter(item => item.id !== id);
    localStorage.setItem("cartProducts", JSON.stringify(updatedCart));

    
    drawCartProducts(updatedCart);
}


allproducts.addEventListener("click", function(e){
    if(e.target.classList.contains("span-user")){
        
        let productDiv = e.target.closest(".product-contant-user");
        let title = productDiv.querySelector(".img-title-user").textContent;

        
        let quantitySpan = e.target.parentElement.querySelector("span:nth-of-type(2)");
        let quantity = parseInt(quantitySpan.textContent);

       
        let cart = JSON.parse(localStorage.getItem("cartProducts")) || [];

      
        let productIndex = cart.findIndex(item => item.title === title);

        if(e.target.textContent === "+"){
            quantity++;
            cart[productIndex].quantity = quantity; 
        } else if(e.target.textContent === "-"){
            quantity--;
            if(quantity <= 0){
                
                cart.splice(productIndex, 1);
            } else {
                cart[productIndex].quantity = quantity; 
            }
        }

        
        quantitySpan.textContent = quantity > 0 ? quantity : 0;

     
        localStorage.setItem("cartProducts", JSON.stringify(cart));

       
        drawCartProducts(cart);
    }
});


function drawCartProducts(items){
    let y = items.map((item) => {
        let qty = item.quantity ? item.quantity : 1;
        return `
         <div class="product-contant-user">
            <div class="image-user">
                <img src="${item.imageUrl}" alt="">
            </div>
            <div class="image-info-user">
                <h3 class="img-title-user">${item.title}</h3>
                <p class="product-categury-user">${item.category}</p>
                <p class="product-price-user">${item.price}</p>
                <span class="span-user">-</span>
                <span>${qty}</span>
                <span class="span-user">+</span>
                <button class="product-btn-user bg-danger" onclick="removeFromCart(${item.id})">remove from cart</button>
            </div>
         </div>
        `
    });

    allproducts.innerHTML = y.join("");

    updateTotalPrice(items);
}
function updateTotalPrice(items){
    let price = 0;
    items.forEach(item => {
        let qty = item.quantity ? item.quantity : 1;
        price += Number(item.price.replace("$","")) * qty;
    });
    totalPrice.innerHTML = "$" + price;
}



let likedContainer = document.querySelector(".liked-container");


let favoriteItems = localStorage.getItem("favoriteProducts")
    ? JSON.parse(localStorage.getItem("favoriteProducts"))
    : [];


function displayFavoriteItems(items) {
    if (!likedContainer) return;

    likedContainer.innerHTML = ""; 

    items.forEach(item => {
        
        let productDiv = document.createElement("div");
        productDiv.classList.add("liked-products");

        productDiv.innerHTML = `
            <div class="image-liked">
                <img src="${item.imageUrl}" alt="${item.title}">
            </div>
            <div class="image-info-liked">
                <h3 class="img-title-liked">${item.title}</h3>
                <p class="product-categury-liked">category: ${item.category}</p>
                <i class="fas fa-heart" onclick="removeFromFavorites(${item.id})"></i>
            </div>
        `;

        likedContainer.appendChild(productDiv);
    });
}


function removeFromFavorites(id) {
    favoriteItems = favoriteItems.filter(item => item.id !== id);
    localStorage.setItem("favoriteProducts", JSON.stringify(favoriteItems));
    displayFavoriteItems(favoriteItems);
}


displayFavoriteItems(favoriteItems)