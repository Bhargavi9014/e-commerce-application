if (localStorage.getItem("role") !== "user") {
    alert("Access denied");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", loadProducts);

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadProducts() {
    const products = getProducts();
    const container = document.getElementById("productList");
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p style='color:white;'>No products available</p>";
        return;
    }

    products.forEach(p => {
        container.innerHTML += `
            <div class="product-card">
                <img 
                src="${p.image && p.image.startsWith('http') 
                    ? p.image 
                    : 'https://via.placeholder.com/400x250?text=No+Image'}"
                class="product-img"
                >
                <div class="product-info">
                    <h3>${p.title}</h3>
                    <p class="price">₹${p.price}</p>
                    <p class="category">${p.category}</p>
                    <button onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        `;
    });

}

function addToCart(productId) {
    const cart = getCart();
    const products = getProducts();
    const product = products.find(p => p.id === productId);

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: 1
        });
    }

    saveCart(cart);
    alert("Added to cart");
}