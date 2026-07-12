// ===========================
// Smooth Navbar Active Link
// ===========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ===========================
// Reveal Sections on Scroll
// ===========================

const revealElements = document.querySelectorAll("section");

const revealOnScroll = () => {
    revealElements.forEach(section => {
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            section.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===========================
// Typing Effect
// ===========================

const text = "AI/ML Enthusiast | Software Developer | Tech Explorer";
const typingElement = document.querySelector(".tagline");

let index = 0;

function typeText() {
    if (typingElement && index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 50);
    }
}

if (typingElement) {
    typingElement.textContent = "";
    typeText();
}