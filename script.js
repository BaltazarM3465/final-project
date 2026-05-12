
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const contrastToggle = document.querySelector(".contrast-toggle");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
  });
}

if (contrastToggle) {
  contrastToggle.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });
}

const searchInput = document.querySelector("#productSearch");
const productCards = document.querySelectorAll(".product-card");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    productCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? "block" : "none";
    });
  });
}

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (name.length < 2 || !email.includes("@") || message.length < 10) {
      formMessage.textContent = "Please enter a valid name, email, and message of at least 10 characters.";
      formMessage.className = "error";
      return;
    }

    formMessage.textContent = "Thank you! Your message has been received.";
    formMessage.className = "success";
    contactForm.reset();
  });
}
