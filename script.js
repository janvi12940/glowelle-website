// 🌸 GLOWELLE CART SCRIPT
document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  updateCartCount();

  // 🛍️ Render cart if on cart page
  const cartItemsContainer = document.getElementById("cart-items");
  if (cartItemsContainer) renderCart();

  // Function to render items
  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      document.getElementById("cart-total").textContent = "₹0";
      return;
    }

    cart.forEach((item, index) => {
      total += item.price;

      const itemDiv = document.createElement("div");
      itemDiv.classList.add("cart-item");
      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-img">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsContainer.appendChild(itemDiv);
    });

    document.getElementById("cart-total").textContent = `₹${total}`;

    // Remove button functionality
    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = btn.dataset.index;
        cart.splice(i, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
        updateCartCount();
      });
    });
  }

  function updateCartCount() {
    if (cartCount) cartCount.textContent = cart.length;
  }
});
