let allProducts = document.querySelector(".products")
let getCart = localStorage.getItem("productInCart")
if (getCart) {
    let item = JSON.parse(getCart)
    drowProduct(item)
}

function drowProduct(products) {
    let y = products.map((item, index) => {
        return `
            <div class="product-item">
                <img src="${item.imageUrl}" alt="">
                <div class="product-desc">
                    <h2>${item.title}</h2>
                    <h4 style="color: green; margin:5px 0;">$ ${item.price}</h4>
                    <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                    <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                    <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                    <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                    <i class="fa-solid fa-star" style="color: #f55932;"></i>
                </div>
                <div class="product-action">
                    <button class="add_to_cart" onclick= "remove(${index})">Remove Cart</button>
                </div>
            </div>
        `
    })
    allProducts.innerHTML = y.join("");
}

function updateCartCount() {
  let productsInCart = JSON.parse(localStorage.getItem("productInCart")) || [];
  const badge = document.querySelector(".cart .badge");

  if (productsInCart.length > 0) {
    badge.style.display = "block";       
    badge.textContent = productsInCart.length;  
  } else {
    badge.style.display = "none";        
  }
}

function remove(index) {
  let remove_products = JSON.parse(localStorage.getItem("productInCart")) || [];
  remove_products.splice(index, 1);
  localStorage.setItem("productInCart", JSON.stringify(remove_products));
  drowProduct(remove_products);  
  updateCartCount();             
}
