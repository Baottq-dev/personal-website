// Custom cursor with interactive effects
document.addEventListener('DOMContentLoaded', () => {
    const cursorInner = document.querySelector('.cursor-inner');
    const cursorOuter = document.querySelector('.cursor-outer');
    
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Track mouse position
    let mouseX = 0;
    let mouseY = 0;
    let innerX = 0;
    let innerY = 0;
    let outerX = 0;
    let outerY = 0;
    
    // Store states for cursor effects
    let isHovering = false;
    let isClicking = false;
    let isScrolling = false;
    let scrollTimeout;
    
    // Animation settings
    const innerLerp = 0.2; // Faster follow
    const outerLerp = 0.1; // Slower follow
    
    // Update mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Track hover states for interactive elements
    const interactiveElements = document.querySelectorAll(
        'a, button, .btn, input, textarea, .project-card, .skill-item, .theme-toggle, .toggle-label'
    );
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            isHovering = true;
            cursorInner.classList.add('cursor-hover');
            cursorOuter.classList.add('cursor-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            isHovering = false;
            cursorInner.classList.remove('cursor-hover');
            cursorOuter.classList.remove('cursor-hover');
        });
    });
    
    // Track click states
    document.addEventListener('mousedown', () => {
        isClicking = true;
        cursorInner.classList.add('cursor-clicking');
        cursorOuter.classList.add('cursor-clicking');
    });
    
    document.addEventListener('mouseup', () => {
        isClicking = false;
        cursorInner.classList.remove('cursor-clicking');
        cursorOuter.classList.remove('cursor-clicking');
    });
    
    // Track scroll states
    document.addEventListener('scroll', () => {
        isScrolling = true;
        cursorInner.classList.add('cursor-scrolling');
        cursorOuter.classList.add('cursor-scrolling');
        
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
            cursorInner.classList.remove('cursor-scrolling');
            cursorOuter.classList.remove('cursor-scrolling');
        }, 150);
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseout', (e) => {
        if (e.relatedTarget === null) {
            cursorInner.style.opacity = '0';
            cursorOuter.style.opacity = '0';
        }
    });
    
    document.addEventListener('mouseover', () => {
        cursorInner.style.opacity = '1';
        cursorOuter.style.opacity = '1';
    });
    
    // Animation loop for smooth cursor movement
    const animate = () => {
        // Calculate smooth positions using linear interpolation (LERP)
        innerX += (mouseX - innerX) * innerLerp;
        innerY += (mouseY - innerY) * innerLerp;
        outerX += (mouseX - outerX) * outerLerp;
        outerY += (mouseY - outerY) * outerLerp;
        
        // Update cursor positions
        cursorInner.style.transform = `translate3d(${innerX}px, ${innerY}px, 0)`;
        cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
        
        requestAnimationFrame(animate);
    };
    
    animate();
}); 