// Product List
const products = [
  {
    id: 1,
    name: "Laptop",
    price: 75000,
    emoji: "💻",
  },
  {
    id: 2,
    name: "Headphones",
    price: 2500,
    emoji: "🎧",
  },
  {
    id: 3,
    name: "Keyboard",
    price: 3500,
    emoji: "⌨️",
  },
  {
    id: 4,
    name: "Mouse",
    price: 1500,
    emoji: "🖱️",
  },
  {
    id: 5,
    name: "Smart Watch",
    price: 8500,
    emoji: "⌚",
  },
  {
    id: 6,
    name: "Mobile Phone",
    price: 45000,
    emoji: "📱",
  },
];

// Shopping Cart Array
let cart = [];

// Display Products
function displayProducts() {
  const productList = document.getElementById("product-list");

  productList.innerHTML = "";

  products.forEach((product) => {
    productList.innerHTML += `
            <div class="product-card border rounded-xl p-5 shadow-sm">

                <div class="text-5xl text-center mb-4">
                    ${product.emoji}
                </div>

                <h3 class="text-lg font-bold mb-2">
                    ${product.name}
                </h3>

                <p class="text-violet-600 font-bold mb-4">
                    Rs. ${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    onclick="addToCart(${product.id})"
                    class="w-full bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-lg">

                    Add to Cart

                </button>

            </div>
        `;
  });
}

// Add Product to Cart
function addToCart(productId) {
  const product = products.find((item) => item.id === productId);

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  displayCart();
}

// Display Cart Items
function displayCart() {
  const cartItems = document.getElementById("cart-items");

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <p class="text-gray-500 text-center py-5">
                Your cart is empty!
            </p>
        `;
  }

  cart.forEach((item) => {
    cartItems.innerHTML += `

            <div class="cart-item">

                <h3 class="font-bold text-lg">
                    ${item.emoji} ${item.name}
                </h3>

                <p class="text-gray-600">
                    Rs. ${item.price.toLocaleString("en-IN")}
                </p>

                <div class="flex items-center justify-between mt-3">

                    <div class="flex items-center gap-2">

                        <button
                            onclick="decreaseQuantity(${item.id})"
                            class="quantity-btn bg-gray-200 hover:bg-gray-300">
                            -
                        </button>

                        <span class="font-bold">
                            ${item.quantity}
                        </span>

                        <button
                            onclick="increaseQuantity(${item.id})"
                            class="quantity-btn bg-violet-600 text-white">
                            +
                        </button>

                    </div>

                    <button
                        onclick="removeItem(${item.id})"
                        class="text-red-500 hover:text-red-700 font-semibold">

                        Remove

                    </button>

                </div>

                <p class="font-semibold text-right mt-2">
                    Subtotal: Rs.
                    ${(item.price * item.quantity).toLocaleString("en-IN")}
                </p>

            </div>

        `;
  });

  calculateTotal();

  updateCartCount();
}

// Increase Quantity
function increaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);

  if (item) {
    item.quantity++;
  }

  displayCart();
}

// Decrease Quantity
function decreaseQuantity(productId) {
  const item = cart.find((item) => item.id === productId);

  if (item) {
    item.quantity--;

    if (item.quantity <= 0) {
      removeItem(productId);

      return;
    }
  }

  displayCart();
}

// Remove Item
function removeItem(productId) {
  cart = cart.filter((item) => item.id !== productId);

  displayCart();
}

// Calculate Total Price
function calculateTotal() {
  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  document.getElementById("total-price").textContent =
    total.toLocaleString("en-IN");
}

// Update Cart Count
function updateCartCount() {
  const count = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  document.getElementById("cart-count").textContent = count;
}

// Clear Cart
function clearCart() {
  cart = [];

  displayCart();
}

// Initial Display
displayProducts();

displayCart();
