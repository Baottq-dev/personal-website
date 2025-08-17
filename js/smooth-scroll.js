// Custom smooth scrolling with inertia effect
class SmoothScroll {
    constructor() {
        // DOM elements
        this.body = document.body;
        this.viewport = document.querySelector('html');
        this.scrollContainer = document.querySelector('#smooth-scroll');
        
        // If we don't have a scroll container, create one
        if (!this.scrollContainer) {
            // Create wrapper around content
            this.scrollContainer = document.createElement('div');
            this.scrollContainer.id = 'smooth-scroll';
            
            // Move all body children to container
            while (document.body.firstChild) {
                this.scrollContainer.appendChild(document.body.firstChild);
            }
            
            // Append container to body
            document.body.appendChild(this.scrollContainer);
        }
        
        // Scroll properties
        this.scrollY = 0;
        this.targetScrollY = 0;
        this.currentScrollY = 0;
        this.scrollDirection = 'down';
        this.rafID = null;
        this.isRAFCanceled = false;
        
        // Options
        this.options = {
            smooth: true,
            lerp: 0.1, // Lower = smoother
            multiplier: 1.0
        };
        
        // Cache scroll position for requestAnimationFrame
        this.lastScrollY = window.scrollY || 0;
        this.lastTargetY = 0;
        
        // Initialize
        this.init();
    }
    
    init() {
        this.setupStyles();
        this.setupListeners();
        this.update();
    }
    
    setupStyles() {
        // Set body to fixed position to avoid scroll
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.height = '100%';
        document.body.style.top = '0';
        document.body.style.left = '0';
        
        // Set up container
        this.scrollContainer.style.position = 'absolute';
        this.scrollContainer.style.top = '0';
        this.scrollContainer.style.left = '0';
        this.scrollContainer.style.width = '100%';
        this.scrollContainer.style.willChange = 'transform';
    }
    
    setupListeners() {
        // Listen for window resize
        window.addEventListener('resize', this.onResize.bind(this));
        
        // Listen for wheel events
        window.addEventListener('wheel', this.onWheel.bind(this), { passive: false });
        
        // Listen for scroll events (mobile)
        window.addEventListener('scroll', this.onScroll.bind(this), { passive: false });
        
        // Listen for keyboard scroll
        window.addEventListener('keydown', this.onKeyDown.bind(this));
    }
    
    onResize() {
        // Set container height to enable scrolling
        document.body.style.height = `${this.scrollContainer.getBoundingClientRect().height}px`;
    }
    
    onScroll(e) {
        // Update target position
        this.targetScrollY = window.scrollY || 0;
        
        // Prevent default only if enabled
        if (this.options.smooth) {
            e.preventDefault();
        }
    }
    
    onWheel(e) {
        // Calculate target scroll position based on wheel delta
        this.targetScrollY += e.deltaY * this.options.multiplier;
        
        // Constrain target to bounds
        this.targetScrollY = Math.max(0, Math.min(
            this.targetScrollY,
            document.body.scrollHeight - window.innerHeight
        ));
        
        // Update window scroll position
        window.scrollTo(0, this.targetScrollY);
        
        // Determine scroll direction
        this.scrollDirection = e.deltaY > 0 ? 'down' : 'up';
        
        // Prevent default behavior only if smooth scrolling is enabled
        if (this.options.smooth) {
            e.preventDefault();
        }
    }
    
    onKeyDown(e) {
        const keyCodes = {
            38: -30, // Arrow up
            40: 30,  // Arrow down
            32: 100, // Space
            33: -window.innerHeight, // Page up
            34: window.innerHeight   // Page down
        };
        
        if (keyCodes[e.keyCode]) {
            this.targetScrollY += keyCodes[e.keyCode] * this.options.multiplier;
            
            // Constrain target to bounds
            this.targetScrollY = Math.max(0, Math.min(
                this.targetScrollY,
                document.body.scrollHeight - window.innerHeight
            ));
            
            window.scrollTo(0, this.targetScrollY);
            
            // Direction
            this.scrollDirection = keyCodes[e.keyCode] > 0 ? 'down' : 'up';
        }
    }
    
    update() {
        // Cancel previous RAF if it exists
        if (this.rafID) {
            window.cancelAnimationFrame(this.rafID);
            this.isRAFCanceled = true;
        }
        
        // Calculate LERP scroll position
        this.currentScrollY += (this.targetScrollY - this.currentScrollY) * this.options.lerp;
        
        if (Math.abs(this.targetScrollY - this.currentScrollY) < 0.05) {
            this.currentScrollY = this.targetScrollY;
        }
        
        // Apply transform
        const transform = `translate3d(0, ${-this.currentScrollY.toFixed(2)}px, 0)`;
        this.scrollContainer.style.transform = transform;
        
        // Store the scroll position for next frame
        this.lastScrollY = window.scrollY || 0;
        
        // Trigger scroll events for components that listen to scroll
        const scrollEvent = new Event('smooth-scroll');
        scrollEvent.deltaY = this.targetScrollY - this.lastTargetY;
        scrollEvent.scrollY = this.currentScrollY;
        scrollEvent.direction = this.scrollDirection;
        window.dispatchEvent(scrollEvent);
        
        this.lastTargetY = this.targetScrollY;
        
        // Continue animation
        this.rafID = window.requestAnimationFrame(this.update.bind(this));
        this.isRAFCanceled = false;
    }
    
    // Public methods
    scrollTo(target, options = {}) {
        if (typeof target === 'number') {
            // If target is a number, use as pixel value
            this.targetScrollY = target;
        } else {
            // If target is an element, get its position
            const element = typeof target === 'string' ? document.querySelector(target) : target;
            
            if (element) {
                const rect = element.getBoundingClientRect();
                this.targetScrollY = window.scrollY + rect.top - (options.offset || 0);
            }
        }
        
        // Update window scroll position for native events
        window.scrollTo(0, this.targetScrollY);
        
        return this;
    }
}

// Initialize smooth scroll on page load
document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugin first
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize smooth scroll
    const smoothScroller = new SmoothScroll();
    
    // Recalculate heights on page load and when content changes
    setTimeout(() => {
        smoothScroller.onResize();
    }, 500);
    
    // Wait for images to load
    window.addEventListener('load', () => {
        smoothScroller.onResize();
    });
    
    // Update ScrollTrigger to work with smooth scrolling
    ScrollTrigger.scrollerProxy(document.body, {
        scrollTop(value) {
            if (arguments.length) {
                smoothScroller.scrollTo(value);
            }
            return smoothScroller.currentScrollY;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });
    
    // Update ScrollTrigger on scroll
    window.addEventListener('smooth-scroll', () => {
        ScrollTrigger.update();
    });
}); 