function showPage(page) {
    let sections = document.querySelectorAll("section");
    sections.forEach(section => {
        section.classList.remove("active");
    });
    document.getElementById(page).classList.add("active");
}

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {
        document.getElementById("status").innerHTML = "Login berhasil!";
        showPage("home");
    } else {
        document.getElementById("status").innerHTML = "Username atau password salah!";
    }
}

function logout() {
    alert("Anda berhasil logout");
    showPage("login");
}
