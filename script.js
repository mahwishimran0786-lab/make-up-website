// =======================
// CATEGORY FILTER & SEARCH
// =======================
const buttons = document.querySelectorAll(".filter-buttons button");
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("searchInput");

let currentCategory = "all";
let cart = []; // 🛒 Cart array

/* CATEGORY BUTTONS */
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active-btn"));
    button.classList.add("active-btn");

    currentCategory = button.getAttribute("data-category");
    filterProducts();
  });
});

/* SEARCH FILTER */
searchInput.addEventListener("keyup", filterProducts);

/* MAIN FILTER FUNCTION */
function filterProducts() {
  const searchValue = searchInput.value.toLowerCase();

  cards.forEach((card) => {
    const productName = card.querySelector("h4").textContent.toLowerCase();
    const productCategory = card.getAttribute("data-category").toLowerCase();

    const matchesCategory =
      currentCategory === "all" || productCategory === currentCategory;
    const matchesSearch =
      productName.includes(searchValue) ||
      productCategory.includes(searchValue);

    card.style.display = matchesCategory && matchesSearch ? "block" : "none";
  });
}

// =======================
// CART FUNCTIONALITY
// =======================
const addToCartButtons = document.querySelectorAll(".card button");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.querySelector(".close-cart");

/* ADD TO CART BUTTONS */
addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    const productName = card.querySelector("h4").textContent;
    const price = card.querySelector(".price").textContent;
    const img = card.querySelector("img").src;

    // Increase qty if already in cart
    const existing = cart.find((item) => item.name === productName);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: productName, price, img, qty: 1 });
    }

    updateCartUI();
  });
});

/* OPEN CART */
function openCart() {
  cartModal.style.display = "flex";
  updateCartUI();
}

/* CLOSE CART */
closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

/* UPDATE CART UI */
function updateCartUI() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const itemPrice = parseFloat(item.price.replace("$", "")) * item.qty;
    total += itemPrice;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" width="50">
        <span>${item.name}</span>
        <span>$${itemPrice.toFixed(2)}</span>
        <input type="number" min="1" value="${item.qty}" onchange="updateQty(${index}, this.value)">
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  cartTotal.textContent = "Total: $" + total.toFixed(2);
}

/* UPDATE QUANTITY */
function updateQty(index, newQty) {
  cart[index].qty = parseInt(newQty);
  updateCartUI();
}

/* REMOVE FROM CART */
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}
