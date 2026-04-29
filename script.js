// --- Typing Animation ---
const words = ["Data Analyst.", "Problem Solver.", "Tech Enthusiast.", "Statistical Thinker."];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

function type() {
    currentWord = words[i];
    if (isDeleting) {
        document.getElementById("typing-text").textContent = currentWord.substring(0, j - 1);
        j--;
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
            setTimeout(type, 500);
            return;
        }
        setTimeout(type, deletingSpeed);
    } else {
        document.getElementById("typing-text").textContent = currentWord.substring(0, j + 1);
        j++;
        if (j === currentWord.length) {
            isDeleting = true;
            setTimeout(type, pauseTime);
            return;
        }
        setTimeout(type, typingSpeed);
    }
}

// --- Navbar Scroll Effect ---
window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

// --- Smooth Scrolling for Navigation Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- Set Current Year in Footer ---
document.getElementById("year").textContent = new Date().getFullYear();

// --- Initialize Typing Animation ---
document.addEventListener("DOMContentLoaded", () => {
    type();
});

// --- Form Submission (Prevent Default) ---
document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for your message! This is a demo portfolio, so the message wasn't actually sent.");
    e.target.reset();
});
