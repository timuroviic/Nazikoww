
// =================================
// ROMANTIC WEBSITE
// =================================

const revealButton = document.getElementById("revealButton");
const secretMessage = document.getElementById("secretMessage");
const heartsLayer = document.getElementById("heartsLayer");

// ОТКРЫТИЕ ПИСЬМА

revealButton.addEventListener("click", () => {

    secretMessage.classList.add("show");

    revealButton.textContent = "Ещё немного любви ❤️";
    revealButton.setAttribute("aria-expanded", "true");

    // Создаём сердечки
    createHearts(20);

});

// АНИМАЦИЯ СЕРДЕЧЕК

function createHearts(amount) {

    const symbols = ["♥", "♡", "💗", "💕"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 22) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heartsLayer.appendChild(heart);

        // Удаляем сердечко после анимации
        setTimeout(() => {
            heart.remove();
        }, 6500);

    }
}
