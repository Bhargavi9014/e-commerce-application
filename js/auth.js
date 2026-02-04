function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (!email || !password || !role) {
        alert("Please fill all fields");
        return;
    }

    if (role === "vendor" && email === "vendor@test.com" && password === "1234") {
        localStorage.setItem("role", "vendor");
        window.location.href = "vendor.html";
    }
    else if (role === "user" && email === "user@test.com" && password === "1234") {
        localStorage.setItem("role", "user");
        window.location.href = "user.html";
    }
    else {
        alert("Invalid credentials");
    }
}