// ==========================
// AOZORA ARCHIVE - VERSION 1
// ==========================

// Fade-in animation for cards
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.15
});

cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease";
    observer.observe(card);
});

// Update footer year automatically
const footer = document.querySelector("footer p");
if (footer) {
    footer.textContent = `© ${new Date().getFullYear()} Rei Aozora`;
}

// Welcome message in the browser console
console.log("Welcome to Aozora Archive.");