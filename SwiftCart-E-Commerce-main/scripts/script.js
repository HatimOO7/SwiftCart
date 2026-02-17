/************************************************************
 * Global Product Cache
 * ----------------------------------------------------------
 * We fetch all products once and store them here.
 * This avoids multiple API calls when showing details
 * or adding to cart.
 ************************************************************/
let PRODUCTS = [];


/************************************************************
 * Load All Products From API
 * ----------------------------------------------------------
 * Fetch products once when the page loads.
 ************************************************************/
const loadAllProducts = async () => {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();

        // Store products in memory
        PRODUCTS = data;

        // Render products to UI
        displayAllProducts(PRODUCTS);

    } catch (error) {
        console.error("Error loading products:", error);
    }
};


/************************************************************
 * Display All Products
 * ----------------------------------------------------------
 * Render product cards efficiently using DocumentFragment
 * to minimize DOM reflow.
 ************************************************************/
const displayAllProducts = (products) => {
    const container = document.getElementById("cards-container");
    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-2xl overflow-hidden shadow-md p-4";

        card.innerHTML = `
            <div class="overflow-hidden">
                <img src="${product.image}" 
                     class="w-full h-64 object-cover">
            </div>

            <div class="p-5 space-y-3">
                <div class="flex justify-between text-sm text-gray-500">
                    <span class="capitalize">${product.category}</span>
                    <span class="text-yellow-500">
                        ⭐ ${product.rating.rate} (${product.rating.count})
                    </span>
                </div>

                <h3 class="text-lg font-semibold">
                    ${product.title}
                </h3>

                <p class="font-bold text-xl">
                    $${product.price}
                </p>

                <div class="flex gap-3 pt-2">
                    <button 
                        class="details-btn border py-2 rounded-lg text-sm"
                        data-id="${product.id}">
                        Details
                    </button>

                    <button 
                        class="add-cart-btn btn btn-primary py-2"
                        data-id="${product.id}">
                        Add To Cart
                    </button>
                </div>
            </div>
        `;

        fragment.appendChild(card);
    });

    container.appendChild(fragment);
};


/************************************************************
 * Event Delegation
 * ----------------------------------------------------------
 * Instead of inline onclick, we listen globally and
 * detect which button was clicked.
 ************************************************************/
document.addEventListener("click", (event) => {

    // Details button click
    if (event.target.closest(".details-btn")) {
        const id = event.target.closest(".details-btn").dataset.id;
        showProductDetails(id);
    }

    // Add to cart button click
    if (event.target.closest(".add-cart-btn")) {
        const id = event.target.closest(".add-cart-btn").dataset.id;
        addToCart(id);
    }
});


/************************************************************
 * Show Product Details Modal
 * ----------------------------------------------------------
 * Get product from cached PRODUCTS array.
 * No additional API request required.
 ************************************************************/
const showProductDetails = (id) => {
    const product = PRODUCTS.find(p => p.id == id);
    if (!product) return;

    const detailsBox = document.getElementById("details-container");

    detailsBox.innerHTML = `
        <h2 class="text-lg font-bold mb-2">${product.title}</h2>
        <p class="text-gray-600 text-sm mb-2">
            ${product.description}
        </p>
        <p class="font-semibold mb-2">
            Price: $${product.price} | 
            Rating: ${product.rating.rate} / 5
        </p>
        <button class="btn btn-primary w-full">
            Add to Cart
        </button>
    `;

    document.getElementById("product_modal").showModal();
};


/************************************************************
 * Cart Utilities
 * ----------------------------------------------------------
 * Small helper functions to keep logic clean.
 ************************************************************/
const getCart = () => {
    return JSON.parse(localStorage.getItem("cart")) || [];
};

const saveCart = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI(cart);
};


/************************************************************
 * Add Product To Cart
 * ----------------------------------------------------------
 * Adds selected product into localStorage cart.
 ************************************************************/
const addToCart = (id) => {
    const product = PRODUCTS.find(p => p.id == id);
    if (!product) return;

    const cart = getCart();

    // Add product
    cart.push(product);

    // Save updated cart
    saveCart(cart);
};


/************************************************************
 * Update Cart UI
 * ----------------------------------------------------------
 * Handles:
 *  - Cart count number
 *  - Cart dropdown items
 ************************************************************/
const updateCartUI = (cart) => {

    // Update cart count correctly
    const cartCount = document.getElementById("shopping-cart");
    cartCount.innerText = cart.length;

    const cartContainer = document.getElementById("cart-items");
    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {

        const cartBox = document.createElement("div");
        cartBox.className = "flex justify-between items-center border-b pb-2";

        cartBox.innerHTML = `
            <div>
                <p class="font-medium">${item.title}</p>
                <p class="text-gray-500 text-xs">$${item.price}</p>
            </div>

            <button 
                class="text-red-500 text-xs cursor-pointer"
                onclick="removeProduct(${index})">
                Remove
            </button>
        `;

        cartContainer.appendChild(cartBox);
    });
};


/************************************************************
 * Remove Product From Cart
 * ----------------------------------------------------------
 * Removes item by index and updates UI instantly.
 ************************************************************/
const removeProduct = (index) => {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
};


/************************************************************
 * Toggle Cart Dropdown Visibility
 ************************************************************/
const showAddedCart = () => {
    const dropdown = document.getElementById("cart-dropdown");
    dropdown.classList.toggle("hidden");
};


/************************************************************
 * Initialize On Page Load
 ************************************************************/
window.addEventListener("DOMContentLoaded", () => {

    // Load products from API
    loadAllProducts();

    // Load cart from storage and render
    updateCartUI(getCart());
});
