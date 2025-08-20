import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Final_Project_SV11_12';
}
// 
interface Product {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
}

interface CartItem extends Product {
  qty: number;
}

// Sample products
const products: Product[] = [
  { id: 1, name: "Runner X1", price: 69.99, img: "sneaker.jpg", desc: "Lightweight shoe" },
  { id: 2, name: "City Backpack", price: 49.5, img: "backpack.jpg", desc: "Minimal backpack" }
];

let cart: CartItem[] = [];

function addToCart(id: number): void {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    const prod = products.find(p => p.id === id);
    if (prod) {
      cart.push({ ...prod, qty: 1 });
    }
  }
  renderCart();
}

function removeFromCart(id: number): void {
  cart = cart.filter(p => p.id !== id);
  renderCart();
}

function renderProducts(): void {
  const container = document.getElementById("products");
  if (!container) return;
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to cart</button>
    </div>
  `).join("");
}

function renderCart(): void {
  const container = document.getElementById("cart");
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = "<p>Cart is empty.</p>";
    return;
  }
  container.innerHTML = cart.map(item => `
    <div>
      ${item.name} × ${item.qty} = $${(item.qty * item.price).toFixed(2)}
      <button onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join("");
}

// Expose functions globally so HTML buttons can call them
(window as any).addToCart = addToCart;
(window as any).removeFromCart = removeFromCart;

// Initialize
document.addEventListener("DOMContentLoaded", renderProducts);
