// Mobile navigation menu
function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("active");
}

// Automatically update copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Close mobile menu after clicking a link
const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const navLinks = document.querySelector(".nav-links");

        if (navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
        }
    });
});
