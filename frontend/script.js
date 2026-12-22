const API_URL = "https://issue-tracker-system-550d.onrender.com/api";

// Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {

        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {

            localStorage.setItem("accessToken", data.session.access_token);

            document.getElementById("message").innerText =
                "Login successful!";

            window.location.href = "dashboard.html";

        } else {

            document.getElementById("message").innerText = data.message;

        }

    } catch (error) {

        document.getElementById("message").innerText =
            "Unable to connect to server.";

    }

});


// Registration
document.getElementById("registerForm").addEventListener("submit", async (e) => {

    e.preventDefault();

    const full_name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    try {

        const response = await fetch(`${API_URL}/auth/register`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                full_name,
                email,
                password
            })
        });

        const data = await response.json();

        document.getElementById("message").innerText = data.message;

    } catch (error) {

        document.getElementById("message").innerText =
            "Unable to connect to server.";

    }

});