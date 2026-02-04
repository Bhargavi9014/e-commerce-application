if (localStorage.getItem("role") !== "user") {
    alert("Access denied");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", loadCart);

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
    const cart = getCart();
    const table = document.getElementById("cartTable");
    table.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        table.innerHTML = `<tr><td colspan="5">Cart is empty</td></tr>`;
        document.getElementById("grandTotal").innerText = "";
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        table.innerHTML += `
            <tr>
                <td>${item.title}</td>
                <td>₹${item.price}</td>
                <td>${item.quantity}</td>
                <td>₹${itemTotal}</td>
                <td>
                    <button onclick="removeItem(${index})">Remove</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("grandTotal").innerText = `Grand Total: ₹${total}`;
}

function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    loadCart();
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) return;

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        orderId: "ORD" + Date.now(),
        items: cart,
        total: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
        date: new Date().toLocaleString()
    });

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    alert("Order placed successfully!");
    window.location.href = "orders.html";
}