if (localStorage.getItem("role") !== "vendor") {
    alert("Access denied");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", loadProducts);

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
}

function addProduct() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    const image = document.getElementById("image").value;

    if (!title || !price || !category) {
        alert("Please fill required fields");
        return;
    }

    const products = getProducts();

    products.push({
        id: Date.now(),
        title,
        description,
        price,
        category,
        image
    });

    saveProducts(products);
    clearForm();
    loadProducts();
}

function loadProducts() {
    const products = getProducts();
    const table = document.getElementById("productTable");
    table.innerHTML = "";

    products.forEach(p => {
        table.innerHTML += `
            <tr>
                <td>${p.title}</td>
                <td>₹${p.price}</td>
                <td>${p.category}</td>
                <td>
                    <button onclick="deleteProduct(${p.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteProduct(id) {
    let products = getProducts().filter(p => p.id !== id);
    saveProducts(products);
    loadProducts();
}

function clearForm() {
    ["title", "description", "price", "category", "image"].forEach(id => {
        document.getElementById(id).value = "";
    });
}