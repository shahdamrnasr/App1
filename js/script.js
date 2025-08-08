let allProducts = document.querySelector(".products")
let products = [{
        id: 1,
        title: "iPhone 16 Pro",
        price: 25000,
        imageUrl: "img/37b293ddc741583fe18da43d92481850024cac39_original.jpeg"
    },
    {
        id: 2,
        title: "iPhone 15 Pro",
        price: 23000,
        imageUrl: "img/iphone15-pro-cons.webp"
    },
    {
        id: 3,
        title: "iPhone 14 Pro",
        price: 20000,
        imageUrl: "img/Apple-iPhone-16-Pro-hero-geo-240909_inline.jpg.large.jpg"
    },
    {
        id: 4,
        title: "iPhone 13",
        price: 18000,
        imageUrl: "img/سعر-و-مواصفات-iPhone-13.jpg"
    },
    {
        id: 5,
        title: " Blue Headphone",
        price: 750,
        imageUrl: "img/51TTnlrp5LL._UF350,350_QL50_.jpg"
    },
    {
        id: 6,
        title: "Black Smartwatch",
        price: 3500,
        imageUrl: "img/61ZjlBOp+rL.jpg"
    },
    {
        id: 7,
        title: " Brown Headphone",
        price: 850,
        imageUrl: "img/H17e28f523123432b9da01b3cbd64403eI.avif"
    },
    {
        id: 8,
        title: "Gold Watch",
        price: 2000,
        imageUrl: "img/55182-smart-watch.webp"
    }
];

function drowProduct(){
    let y =  products.map((item) =>{
        return`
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
                    <button class="add_to_cart" onclick= "addToCart(${item.id})">Add To Cart</button>
                    <i class="fa-solid fa-heart"></i>
                </div>
            </div>
        `
    })
    allProducts.innerHTML = y.join("");
}
drowProduct()
////////////////////////////////////
//addToCart
let viewProductsDiv = document.querySelector(".veiwProduct div")
let badge = document.querySelector(".badge")

let addedItem = localStorage.getItem('productInCart') ? JSON.parse(localStorage.getItem('productInCart')) : [];
if(addedItem){
    addedItem.map(item =>{
        viewProductsDiv.innerHTML += `<P>${item.title}</P>`
    })
    badge.style.display = "block"
    badge.innerHTML = addedItem.length
}

function addToCart(id){
    let chooseItem = products.find((item) => item.id === id)
    viewProductsDiv.innerHTML += `<P>${chooseItem.title}</P>`
    
    addedItem = [...addedItem , chooseItem]
    localStorage.setItem("productInCart" , JSON.stringify(addedItem))

    let viewProductsDivP = document.querySelectorAll(".veiwProduct div p")
    badge.innerHTML = viewProductsDivP.length
    badge.style.display = "block"

    veiwProduct.style.display = "block"
}

let cart = document.querySelector(".cart")
let veiwProduct = document.querySelector(".veiwProduct")
cart.addEventListener('click' , () =>{
    if(veiwProduct.innerHTML !=""){
        if(veiwProduct.style.display == "block"){
            veiwProduct.style.display = "none"
        }else{
            veiwProduct.style.display = "block"
        }
    }
})