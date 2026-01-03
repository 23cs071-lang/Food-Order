let menu = [
 { name: "Pizza", price: 250, image: "Pizza.webp", type: "fastfood" },
  { name: "Burger", price: 150, image: "burger.webp", type: "fastfood" },
  { name: "Cheese Burger", price: 180, image: "b.webp", type: "fastfood" },
  { name: "Veg Burger", price: 140, image: "veg.webp", type: "fastfood" },
  { name: "Pasta", price: 200, image: "Pasta.webp", type: "italian" },
  { name: "Ice Cream", price: 100, image: "ice.webp", type: "dessert" },
  { name: "Sandwich", price: 120, image: "switch.webp", type: "fastfood" },
  { name: "Fries", price: 80, image: "fires.webp", type: "fastfood" },
  { name: "Veg Pizza", price: 220, image: "vegp.webp", type: "italian" }
];

let cart = [];
let total = 0;

function loadMenu() {
  const mainMenu = document.getElementById("mainMenu");
  mainMenu.innerHTML = "";

  menu.forEach(dish => {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("data-name", dish.name.toLowerCase());

    card.innerHTML = `
      <img src="${dish.image}">
      <h3>${dish.name}</h3>
      <p>₹${dish.price}</p>
      <button onclick="addToCart('${dish.name}', ${dish.price})">Add to Cart</button>
    `;

    mainMenu.appendChild(card);
  });
}

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  cart.forEach((c, i) => {
    cartItems.innerHTML += `
      <li>${c.item} - ₹${c.price}
      <button onclick="removeItem(${i})">❌</button></li>
    `;
  });

  document.getElementById("total").innerText = `Total: ₹${total}`;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  const address = document.getElementById("address").value.trim();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (address === "") {
    alert("Please enter delivery address 📍");
    return;
  }

  alert("Order placed successfully 🎉");
  cart = [];
  total = 0;
  updateCart();
  document.getElementById("address").value = "";
}

function searchDish() {
  const input = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = card.dataset.name.includes(input) ? "block" : "none";
  });
}

window.onload = loadMenu;
