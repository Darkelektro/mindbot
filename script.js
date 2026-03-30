function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function saludo() {
    alert("Hola 👋 Soy MindBot AI, ¿cómo te sientes hoy?");
}
function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (message === "") return;

    addMessage("user", message);
    input.value = "";

    setTimeout(() => {
        let response = getBotResponse(message);
        addMessage("bot", response);
    }, 500);
}

function addMessage(sender, text) {
    let chatBox = document.getElementById("chat-box");

    let msg = document.createElement("div");
    msg.className = sender === "user" ? "user-msg" : "bot-msg";
    msg.textContent = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(message) {
    message = message.toLowerCase();

    if (message.includes("hola")) {
        return "Hola 👋 ¿Cómo te sientes hoy?";
    } 
    else if (message.includes("estres")) {
        return "Te recomiendo respirar profundo 5 veces 🧘";
    } 
    else if (message.includes("triste")) {
        return "Estoy aquí para escucharte 💙";
    } 
    else if (message.includes("ansiedad")) {
        return "Intenta una pausa y respiración lenta 🌿";
    } 
    else {
        return "Cuéntame más, estoy aquí para ayudarte 🤖";
    }
}
function toggleChat() {
    let chat = document.querySelector(".chat-container");

    if (chat.style.display === "none" || chat.style.display === "") {
        chat.style.display = "block";
    } else {
        chat.style.display = "none";
    }
}

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    // Login simple (demo)
    if (user === "admin" && pass === "1234") {
        window.location.href = "index.html";
    } else {
        error.textContent = "Usuario o contraseña incorrectos";
    }
}

function enviarMensaje() {
    const inputs = document.querySelectorAll(".contact-container input, .contact-container textarea");

    inputs.forEach(input => input.value = "");

    alert("Mensaje enviado correctamente ✅");
}