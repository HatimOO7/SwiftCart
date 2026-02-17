/************************************************************
 * Load Product Categories
 * ----------------------------------------------------------
 * Fetch all available categories from API once.
 ************************************************************/
const loadCategories = async () => {
    try {
        const res = await fetch("https://fakestoreapi.com/products/categories");
        const categories = await res.json();
        renderCategories(categories);
    } catch (error) {
        console.error("Failed to load categories:", error);
    }
};


/************************************************************
 * Render Category Buttons
 * ----------------------------------------------------------
 * Uses event delegation instead of inline onclick.
 ************************************************************/
const renderCategories = (categories) => {
    const container = document.getElementById("categories-container");
    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    // "All" category button
    const allItem = document.createElement("li");
    allItem.innerHTML = `
        <button class="btn btn-outline category-btn" data-category="all">
            All
        </button>
    `;
    fragment.appendChild(allItem);

    // Individual category buttons
    categories.forEach(category => {
        const li = document.createElement("li");

        li.innerHTML = `
            <button 
                class="btn btn-outline category-btn"
                data-category="${category}">
                ${category}
            </button>
        `;

        fragment.appendChild(li);
    });

    container.appendChild(fragment);
};


/************************************************************
 * Category Click Handling (Event Delegation)
 * ----------------------------------------------------------
 * Handles all category button clicks in one place.
 ************************************************************/
document.addEventListener("click", (event) => {
    const btn = event.target.closest(".category-btn");
    if (!btn) return;

    const category = btn.dataset.category;

    // Load all products
    if (category === "all") {
        loadAllProducts();
    }
    // Load products by selected category
    else {
        loadProductsByCategory(category);
    }
});


/************************************************************
 * Load Products By Category
 * ----------------------------------------------------------
 * Fetch products for a specific category.
 ************************************************************/
const loadProductsByCategory = async (category) => {
    try {
        const res = await fetch(
            `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`
        );
        const products = await res.json();
        displayProducts(products);
    } catch (error) {
        console.error("Failed to load category products:", error);
    }
};


/************************************************************
 * Display Products (Reusable)
 * ----------------------------------------------------------
 * Same renderer can be used for:
 *  - All products
 *  - Category-based products
 ************************************************************/
const displayProducts = (products) => {
    const container = document.getElementById("cards-container");
    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-2xl overflow-hidden shadow-md p-4";

        card.innerHTML = `
            <div class="overflow-hidden">
                <img src="${product.image}" 
                     class="w-full h-64 object-cover transition duration-500">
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
                        👁 Details
                    </button>

                    <button 
                        class="add-cart-btn btn btn-primary py-2"
                        data-id="${product.id}">
                        🛒 Add
                    </button>
                </div>
            </div>
        `;

        fragment.appendChild(card);
    });

    container.appendChild(fragment);
};


/************************************************************
 * Initial Category Load
 ************************************************************/
loadCategories();
