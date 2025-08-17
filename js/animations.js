// GSAP animations for smoother motion and scroll-triggered effects
document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded!');
        return;
    }
    
    // Register ScrollTrigger plugin
    if (typeof gsap.registerPlugin === 'function' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    } else {
        console.error('ScrollTrigger plugin is not available!');
    }

    // Hero section entrance animation
    const heroTimeline = gsap.timeline();
    
    heroTimeline
        .from('.hero-content h1', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-content p', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-buttons', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.social-links', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6');
    
    // Navbar animation on scroll
    gsap.to('header', {
        scrollTrigger: {
            trigger: 'header',
            start: 'top top',
            end: '+=100',
            scrub: true
        },
        padding: '10px 0',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(20px)',
        ease: 'power2.out'
    });
    
    // About section animations
    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 75%',
            end: 'bottom 75%',
            toggleActions: 'play none none none'
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
    
    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about-content',
            start: 'top 75%',
            end: 'bottom 75%',
            toggleActions: 'play none none none'
        },
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
    
    // Project cards animations
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'bottom 85%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.2,
            ease: 'power2.out'
        });
    });
    
    // Skills section animations with staggered bars
    const skillCategories = document.querySelectorAll('.skills-category');
    
    skillCategories.forEach((category, i) => {
        const skillBars = category.querySelectorAll('.skill-progress');
        
        // Animate category entrance
        gsap.from(category, {
            scrollTrigger: {
                trigger: category,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.2,
            ease: 'power2.out'
        });
        
        // Animate skill bars
        skillBars.forEach((bar) => {
            const originalWidth = bar.style.width;
            
            // Set initial width to 0
            gsap.set(bar, { width: 0 });
            
            // Animate to original width
            gsap.to(bar, {
                scrollTrigger: {
                    trigger: category,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                width: originalWidth,
                duration: 1.5,
                ease: 'power2.out',
                delay: i * 0.2
            });
        });
    });
    
    // Contact section animations
    const contactItems = document.querySelectorAll('.contact-item');
    
    gsap.from(contactItems, {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
    });
    
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    // Text reveal animations for section titles
    gsap.utils.toArray('.section-title').forEach((title) => {
        // Create an overlay for each title
        const overlay = document.createElement('span');
        overlay.classList.add('title-overlay');
        
        // Get the parent of the title
        const parent = title.parentElement;
        
        // Insert the overlay right after the title
        parent.insertBefore(overlay, title.nextSibling);
        
        // Set the width and height of the overlay based on the title's dimensions
        overlay.style.width = title.offsetWidth + 'px';
        overlay.style.height = title.offsetHeight + 'px';
        overlay.style.top = title.offsetTop + 'px';
        overlay.style.left = title.offsetLeft + 'px';
        
        // Animation
        const titleReveal = gsap.timeline({
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
        
        titleReveal
            .from(overlay, {
                scaleX: 0,
                transformOrigin: 'left',
                duration: 0.6,
                ease: 'power2.inOut'
            })
            .to(overlay, {
                scaleX: 0,
                transformOrigin: 'right',
                duration: 0.6,
                ease: 'power2.inOut'
            }, '+=0.1')
            .from(title, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: 'power3.out'
            }, '-=0.8');
    });
    
    // Parallax effects
    const parallaxElements = document.querySelectorAll('.project-image, .about-image');
    
    parallaxElements.forEach((element) => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: -30,
            ease: 'none'
        });
    });
}); 