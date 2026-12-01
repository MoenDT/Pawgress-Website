document.getElementById("loginButton").addEventListener("click", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Perform login logic here eventually (e.g., send a request to the server)
    // For demonstration purposes, let's assume a simple check
    if (username === "admin" && password === "password") {
        alert("Login successful!");
        // Redirect to another page or perform other actions
        window.location.href = "dashboardpage.html";
    } else {
        alert("Invalid username or password.");
    }
});
