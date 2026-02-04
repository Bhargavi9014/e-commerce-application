if (localStorage.getItem("role") !== "user") {
    alert("Access denied");
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", loadOrders);

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const container = document.getElementById("ordersList");

    if (orders.length === 0) {
        container.innerHTML = "<p style='color:white;'>No orders yet</p>";
        return;
    }

    orders.forEach(order => {
        let itemsHTML = "";
        order.items.forEach(i => {
            itemsHTML += `<li>${i.title} × ${i.quantity}</li>`;
        });

        container.innerHTML += `
            <div class="login-container">
                <h3>Order ID: ${order.orderId}</h3>
                <ul>${itemsHTML}</ul>
                <p><strong>Total:</strong> ₹${order.total}</p>
                <p><small>${order.date}</small></p>
            </div>
        `;
    });
}