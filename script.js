// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between bars and times (X)
    const icon = menuToggle.querySelector('i');
    if(navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Typed.js Animation for Hero Section
const typed = new Typed('.typing', {
    strings: [
        'Data Science Enthusiast', 
        'Machine Learning Developer', 
        'Web Developer', 
        'AI Enthusiast', 
        'Software Developer'
    ],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});

// ScrollReveal Animations
ScrollReveal({ 
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.hero-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.hero-img, .skills-grid, .project-container, .ea-grid, .contact-container', { origin: 'bottom' });
ScrollReveal().reveal('.hero-content h1, .about-text', { origin: 'left' });
ScrollReveal().reveal('.hero-content p, .education', { origin: 'right' });

// Basic Form Validation (Optional enhancement before Formspree submission)
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Formspree handles the actual submission, but you can add custom JS validation here
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const message = this.querySelector('textarea[name="message"]').value;

        if(!name || !email || !message) {
            e.preventDefault();
            alert("Please fill in all required fields.");
        }
    });
}