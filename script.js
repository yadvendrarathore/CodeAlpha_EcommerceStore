const products = [
  {id:1, name:"Wireless Headphones", price:1499, img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"},
  {id:2, name:"Smart Watch", price:2499, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"},
  {id:3, name:"Running Shoes", price:1999, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"},
  {id:4, name:"Sunglasses", price:899, img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500"},
  {id:5, name:"Backpack", price:1299, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"},
  {id:6, name:"Bluetooth Speaker", price:1799, img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"},
  {id:7, name:"Mobile Phone", price:14999, img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"},
  {id:8, name:"Laptop", price:45999, img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showProducts(list) {
  document.getElementById("products").innerHTML = list.map(p => `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>`).join("");
}

function searchProducts() {
  const text = document.getElementById("search").value.toLowerCase();
  showProducts(products.filter(p => p.name.toLowerCase().includes(text)));
}

function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({...products.find(p => p.id === id), qty:1});
  saveCart();
  alert("Added to cart ✅");
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cartCount").innerText =
    cart.reduce((sum,i) => sum + i.qty, 0);
  showCart();
}

function showCart() {
  const box = document.getElementById("cartItems");
  if (cart.length === 0) box.innerHTML = "<p>Cart is empty</p>";
  else box.innerHTML = cart.map(i => `
    <div class="cart-item">
      <span>${i.name}<br>₹${i.price}</span>
      <span>
        <button onclick="changeQty(${i.id},-1)">-</button>
        ${i.qty}
        <button onclick="changeQty(${i.id},1)">+</button>
      </span>
    </div>`).join("");
  document.getElementById("total").innerText =
    cart.reduce((sum,i) => sum + i.price * i.qty, 0);
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
}

function openCart() { document.getElementById("cartBox").style.display = "block"; }
function closeCart() { document.getElementById("cartBox").style.display = "none"; }
function openLogin() { document.getElementById("loginBox").style.display = "block"; }
function closeLogin() { document.getElementById("loginBox").style.display = "none"; }

function login() {
  const name = document.getElementById("nameInput").value;
  if (!name) return alert("Please enter your name");
  localStorage.setItem("user", name);
  document.getElementById("userName").innerText = "Hi, " + name;
  closeLogin();
  alert("Login successful ✅");
}

function placeOrder() {
  if (cart.length === 0) return alert("Cart is empty");
  alert("🎉 Order Placed Successfully!");
  cart = [];
  saveCart();
  closeCart();
}

const savedUser = localStorage.getItem("user");
if (savedUser) document.getElementById("userName").innerText = "Hi, " + savedUser;

showProducts(products);
saveCart();