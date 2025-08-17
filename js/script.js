// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-links li').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check for saved theme preference or respect OS preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

// If the user has previously chosen a theme, use that
if (savedTheme) {
    body.classList.toggle('dark-mode', savedTheme === 'dark');
    darkModeToggle.checked = savedTheme === 'dark';
} else {
    // Otherwise respect their OS preference
    body.classList.toggle('dark-mode', prefersDark);
    darkModeToggle.checked = prefersDark;
}

// Handle toggle changes
darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        
        // Add transition animation
        body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        
        // Add transition animation
        body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
    }
});

// Sticky Header (keeping for backward compatibility)
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Magnetic effect for buttons
const magneticElements = document.querySelectorAll('.btn, .project-card, .contact-item, .social-links a');

magneticElements.forEach(magneticElement => {
    magneticElement.classList.add('magnetic-effect');
    
    magneticElement.addEventListener('mousemove', (e) => {
        const bounds = magneticElement.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        
        const moveX = (e.clientX - centerX) * 0.3;
        const moveY = (e.clientY - centerY) * 0.3;
        
        magneticElement.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
    
    magneticElement.addEventListener('mouseleave', () => {
        gsap.to(magneticElement, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
        });
    });
});

// Page transition effect
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = this.getAttribute('href');
        const targetElement = document.querySelector(target);
        
        if (targetElement) {
            // Create overlay for transition effect
            const overlay = document.createElement('div');
            overlay.classList.add('page-transition-overlay');
            document.body.appendChild(overlay);
            
            // Animate overlay
            gsap.to(overlay, {
                opacity: 1,
                duration: 0.3,
                ease: 'power2.inOut',
                onComplete: () => {
                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'auto'
                    });
                    
                    // Hide overlay
                    gsap.to(overlay, {
                        opacity: 0,
                        duration: 0.3,
                        delay: 0.3,
                        ease: 'power2.inOut',
                        onComplete: () => {
                            overlay.remove();
                        }
                    });
                }
            });
        }
    });
});

// Scroll Reveal Animation
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200
});

sr.reveal('.hero-content, .section-title', {});
sr.reveal('.about-image', { origin: 'left' });
sr.reveal('.about-text', { origin: 'right' });
sr.reveal('.project-card, .skill-item, .contact-item', { interval: 200 });

// Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send this data to a server
    // For demonstration purposes, we'll just log it and show an alert
    console.log('Form submitted:', { name, email, subject, message });
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
    
    // Reset the form
    contactForm.reset();
}); 