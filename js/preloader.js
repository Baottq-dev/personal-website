// Advanced preloader with progress indication
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const loaderPath = document.querySelector('.loader-path');
    const progressText = document.querySelector('.loader-progress');
    const loaderText = document.querySelector('.loader-text');
    
    // Text animation
    const loadingTexts = [
        'Loading Experience',
        'Preparing UI',
        'Setting Up 3D Environment',
        'Initializing Particles',
        'Loading Animations'
    ];
    
    let textIndex = 0;
    const textInterval = setInterval(() => {
        textIndex = (textIndex + 1) % loadingTexts.length;
        // Use GSAP for smooth text change
        gsap.to(loaderText, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                loaderText.textContent = loadingTexts[textIndex];
                gsap.to(loaderText, { opacity: 1, duration: 0.5 });
            }
        });
    }, 2000);
    
    // Items to preload
    const totalItems = 10;
    let loadedItems = 0;
    
    // Simulate resource loading
    const resources = [
        'css/style.css',
        'js/script.js',
        'js/animations.js',
        'js/three-bg.js',
        'js/particles.js',
        'js/cursor.js',
        // These could be real resources if you have these images
        'images/profile.jpg',
        'images/project1.jpg',
        'images/project2.jpg',
        'images/project3.jpg'
    ];
    
    // Function to update progress
    function updateProgress(progress) {
        const percentage = Math.floor(progress * 100);
        
        // Update the progress text
        progressText.textContent = `${percentage}%`;
        
        // Update the SVG path (stroke-dashoffset decreases as progress increases)
        const pathLength = 251.2; // Circumference of circle with radius 40
        const dashOffset = pathLength * (1 - progress);
        loaderPath.style.strokeDashoffset = dashOffset;
    }
    
    // Preload resources
    resources.forEach((resource, index) => {
        // Create a new request
        const request = new XMLHttpRequest();
        request.open('GET', resource, true);
        
        // When resource is loaded
        request.onload = function() {
            loadedItems++;
            updateProgress(loadedItems / totalItems);
            
            // When all resources are loaded
            if (loadedItems === totalItems) {
                // Wait a bit for animation effect
                setTimeout(() => {
                    clearInterval(textInterval);
                    
                    // Final animation
                    gsap.to(loaderPath, {
                        strokeDashoffset: 0,
                        duration: 1,
                        ease: 'power2.inOut'
                    });
                    
                    gsap.to(progressText, {
                        opacity: 0,
                        duration: 0.5
                    });
                    
                    gsap.to(loaderText, {
                        text: 'Welcome',
                        duration: 1,
                        delay: 0.5,
                        ease: 'power2.inOut'
                    });
                    
                    setTimeout(() => {
                        // Hide preloader
                        preloader.classList.add('fade-out');
                        
                        // Animate page content in
                        animatePageContent();
                    }, 2000);
                }, 500);
            }
        };
        
        // If there's an error, still update progress
        request.onerror = function() {
            console.error(`Failed to load resource: ${resource}`);
            loadedItems++;
            updateProgress(loadedItems / totalItems);
        };
        
        // Send request
        request.send();
    });
    
    // Function to animate page content in
    function animatePageContent() {
        gsap.from('.hero-content', {
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: 'power3.out',
            stagger: 0.2
        });
        
        gsap.from('header', {
            y: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }
}); 