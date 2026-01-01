const toggler = document.querySelector(".nav__toggler");
const navbar = document.querySelector(".nav");
toggler.addEventListener("click", (e) => {
  navbar.classList.toggle("nav__expanded");
});






import { productsData } from "./products.js";

const cartBtn = document.querySelector(".cart-btn");
const cartBtnMobile = document.querySelector(".cart-btn-mobile");

const cartModal = document.querySelector(".cart");
const backDrop = document.querySelector(".backdrop");
const closeModal = document.querySelector(".cart-item-confirm");
const cartItems = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");
const cartContent = document.querySelector(".cart-content");
const productsDOM = document.querySelector(".products-center");
const clearCartBtn = document.querySelector(".clear-cart");

let cart = [];

let buttonsDOM = [];
// get products
class Products {
  getProducts() {
    return productsData;
  }
}

// dispaly products :
class UI {
  displayProducts(products) {
    let result = "";
    products.forEach((product) => {
      result += `<div class="product ">
      <div class="img-container">
        <img src=${product.imageUrl} class="product-img" />
      </div>
      <div class="product-desc">
      <h1 class="product-title"> ${product.title}</h1>
        <p class="product-price">${product.price}تومان</p>
      </div>
      <button class="btn add-to-cart" data-id=${product.id}>
        افزودن به سبد خرید
      </button>
    </div>`;
    });
    productsDOM.innerHTML = result;
  }
  getCartBtns() {
    const addToCartBtns = [...document.querySelectorAll(".add-to-cart")];
    buttonsDOM = addToCartBtns;
    addToCartBtns.forEach((btn) => {
      const id = btn.dataset.id;
      const isInCart = cart.find((item) => item.id === id);
      if (isInCart) {
        btn.innerText = "در سبد خرید موجود است";
        btn.disabled = true;
      }
      btn.addEventListener("click", (event) => {
        event.target.innerText = "در سبد خرید موجود است";
        event.target.disabled = true;
        // 1. get product from products
        const addedProduct = { ...Storage.getProduct(id), quantity: 1 };

        // 2. add product to cart
        cart = [...cart, addedProduct];
        // 3. save cart in local sotrage
        Storage.saveCart(cart);
        // 4. set cart values
        this.setCartValue(cart);
        // 5. dispaly cart item
        this.addCartItem(addedProduct);
      });
    });
  }

  setCartValue(cart) {
    let tempCartItems = 0;
    const totalPrice = cart.reduce((acc, curr) => {
      tempCartItems += curr.quantity;
      return curr.quantity * curr.price + acc;
    }, 0);
    cartTotal.innerText = `مجموعه سبد خرید : ${parseFloat(totalPrice).toFixed(
      2
    )} تومان`;
    cartItems.innerText = tempCartItems;
  }
  addCartItem(cart) {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `<div><img class="cart-item-img" src=${cart.imageUrl} /></div>
 <div class="cart-item-desc">
   <h4>${cart.title}</h4>
   <h5> ${cart.price}تومان</h5>
 </div>
 <div class="cart-item-conteoller">
   <i class="fas fa-chevron-up" data-id=${cart.id}></i>
   <p class="item-quantity">${cart.quantity}</p>
   <i class="fas fa-chevron-down" data-id=${cart.id}></i>
   </div>
   <i class="fas fa-trash remove-item" data-id=${cart.id}></i>
 `;
    cartContent.appendChild(div);
  }

  setupApp() {
    cart = Storage.getCart();
    this.setCartValue(cart);
    this.populateCart(cart);
  }

  populateCart(cart) {
    cart.forEach((item) => this.addCartItem(item));
  }
  cartLogic() {
    // clear cart button
    clearCartBtn.addEventListener("click", () => {
      this.clearCart();
    });

    // cart functionality
    cartContent.addEventListener("click", (event) => {
      if (event.target.classList.contains("remove-item")) {
        const removeItem = event.target;
        const id = removeItem.dataset.id;
        console.log(id);
        // remove from DOM :
        // console.log(removeItem.parentElement);
        cartContent.removeChild(removeItem.parentElement);

        // remove item from cart not DOM !
        this.removeItem(id);
      } else if (event.target.classList.contains("fa-chevron-up")) {
        const addQuantity = event.target;
        const id = addQuantity.dataset.id;
        const addedItem = cart.find((c) => c.id == id);
        addedItem.quantity++;
        // update storage
        Storage.saveCart(cart);
        // update total price
        this.setCartValue(cart);
        // update item quantity :
        // console.log(addQuantity.nextElementSibling);
        addQuantity.nextElementSibling.innerText = addedItem.quantity;
      } else if (event.target.classList.contains("fa-chevron-down")) {
        const subQuantity = event.target;
        const id = subQuantity.dataset.id;
        const substractedItem = cart.find((c) => c.id == id);

        if (substractedItem.quantity === 1) {
          this.removeItem(id);
          cartContent.removeChild(subQuantity.parentElement.parentElement);
          return;
        }

        substractedItem.quantity--;
        // update storage
        Storage.saveCart(cart);
        // update total price
        this.setCartValue(cart);
        // update item quantity :
        // console.log(subQuantity.nextElementSibling);
        subQuantity.previousElementSibling.innerText = substractedItem.quantity;
      }
    });
  }

  clearCart() {
    // loop on all the item and tigger remove for each one
    cart.forEach((item) => this.removeItem(item.id));
    // console.log(cartContent.children[0]);
    while (cartContent.children.length) {
      cartContent.removeChild(cartContent.children[0]);
    }
    closeModalFunction();
  }

  removeItem(id) {
    // resuable method for signle remove and clear all
    cart = cart.filter((cartItem) => cartItem.id != id);
    this.setCartValue(cart);
    Storage.saveCart(cart);
    const button = this.getSingleButton(id);
    button.disabled = false;
    button.innerHTML = `افزودن به سبد خرید`;
  }


  getSingleButton(id) {
    // should be parseInt to get correct result
    return buttonsDOM.find((btn) => parseInt(btn.dataset.id) === parseInt(id));
  }
}

// storage :
class Storage {
  static saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
  }

  static getProduct(id) {
    const _products = JSON.parse(localStorage.getItem("products"));
    return _products.find((p) => p.id == id);
  }
  static saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  static getCart() {
    return localStorage.getItem("cart")
      ? JSON.parse(localStorage.getItem("cart"))
      : [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const ui = new UI();
  // set up already added cart items
  ui.setupApp();
  const products = new Products();
  //   get all products :
  const productsData = products.getProducts();
  ui.displayProducts(productsData);
  ui.getCartBtns();
  ui.cartLogic();
  Storage.saveProducts(productsData);
});

function showModalFunction() {
  backDrop.style.display = "block";
  cartModal.style.opacity = "1";
  cartModal.style.top = "20%";
}

function closeModalFunction() {
  backDrop.style.display = "none";
  cartModal.style.opacity = "0";
  cartModal.style.top = "-100%";
}

cartBtn.addEventListener("click", showModalFunction);
cartBtnMobile.addEventListener("click", showModalFunction);


closeModal.addEventListener("click", closeModalFunction);
backDrop.addEventListener("click", closeModalFunction);









// acounding



// const tabs = document.querySelectorAll(".tab");
// const tabContents = document.querySelectorAll(".tab-content");
// tabs.forEach((tab) => {
//   tab.addEventListener("click", (e) => {
//     const targeTabContent = document.querySelector(`#${tab.dataset.tabTarget}`);

//     // REMOVE PREVIOUS ACTIVED CLASSES
//     tabs.forEach((tab) => tab.classList.remove("active"));
//     tabContents.forEach((tabContent) => tabContent.classList.remove("active"));

//     // ADD NEW ACTIVE CLASSES
//     tab.classList.add("active");
//     targeTabContent.classList.add("active");
//   });
// });

const accordionHeaders = document.querySelectorAll(".accordion__header");
const accordion = document.querySelector(".accordion");

accordionHeaders.forEach((item) => {
  item.addEventListener("click", (e) => {
    console.log(e.target.parentElement);
    e.target.parentElement.classList.toggle("accordion__expanded");
  });
});
