// Sticky Header
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');

menuToggle.addEventListener('click', function() {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navCta.style.display = navCta.style.display === 'block' ? 'none' : 'block';
});

// Registration Modal
const googleFormBtn = document.querySelector('.google-form-btn');
const registrationModal = document.getElementById('registrationModal');
const modalClose = document.getElementById('modalClose');
const confirmRedirect = document.getElementById('confirmRedirect');
const cancelRedirect = document.getElementById('cancelRedirect');

// Show modal when clicking registration button
googleFormBtn.addEventListener('click', function(e) {
    e.preventDefault();
    registrationModal.style.display = 'flex';
});

// Close modal when clicking close button
modalClose.addEventListener('click', function() {
    registrationModal.style.display = 'none';
});

// Close modal when clicking cancel
cancelRedirect.addEventListener('click', function() {
    registrationModal.style.display = 'none';
});

// Redirect to Google Form when confirming
confirmRedirect.addEventListener('click', function() {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSfEXAMPLE-FORM-ID-HERE/viewform?usp=pp_url', '_blank');
    registrationModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === registrationModal) {
        registrationModal.style.display = 'none';
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.event-card, .timeline-item, .gallery-item, .about-content, .about-visual, .chief-guest-card, .designer-credit').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    observer.observe(el);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                navCta.style.display = 'none';
            }
        }
    });
});

// Form validation (if you add a form later)
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'var(--neon-pink)';
        } else {
            input.style.borderColor = 'rgba(0, 243, 255, 0.2)';
        }
    });
    
    return isValid;
}

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Replace the Google Form URL with your actual form URL
// Example: https://docs.google.com/forms/d/e/1FAIpQLSfYOUR-ACTUAL-FORM-ID/viewform?usp=pp_url