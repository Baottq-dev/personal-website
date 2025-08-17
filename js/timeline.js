// Interactive timeline animations
document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded!');
        return;
    }
    
    // Get timeline elements
    const timelineSection = document.querySelector('.experience');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineProgress = document.querySelector('.timeline-progress');
    
    if (!timelineItems.length) {
        console.warn('No timeline items found');
        return;
    }
    
    // Initialize ScrollTrigger if not already done
    if (typeof ScrollTrigger !== 'undefined' && typeof gsap.registerPlugin === 'function') {
        gsap.registerPlugin(ScrollTrigger);
    }
    
    // Animate the timeline progress
    gsap.set(timelineProgress, {
        scaleY: 0,
        transformOrigin: 'top center'
    });
    
    gsap.to(timelineProgress, {
        scrollTrigger: {
            trigger: timelineSection,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true
        },
        scaleY: 1,
        ease: 'none'
    });
    
    // Animate timeline years and dots
    timelineItems.forEach((item) => {
        // Animate the year label
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            scale: 0.8,
            duration: 1,
            ease: 'power2.out'
        });
        
        // Get dot element
        const dot = item.querySelector('.timeline-dot');
        
        // Create a pulsing animation for the dot
        gsap.to(dot, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.8)',
            repeat: -1,
            yoyo: true,
            duration: 1.5
        });
        
        // Animate content card
        const content = item.querySelector('.timeline-content');
        
        gsap.from(content, {
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                toggleActions: 'play none none none'
            },
            x: item.classList.contains('even') ? -50 : 50,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        });
        
        // Staggered animation for list items
        const listItems = item.querySelectorAll('.timeline-achievements li');
        
        gsap.from(listItems, {
            scrollTrigger: {
                trigger: item,
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            x: 20,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            delay: 0.5
        });
        
        // Staggered animation for tech tags
        const techTags = item.querySelectorAll('.timeline-tech span');
        
        gsap.from(techTags, {
            scrollTrigger: {
                trigger: item,
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 10,
            scale: 0.8,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            delay: 0.8
        });
    });
    
    // Add parallax effect to the timeline section
    gsap.to('.experience::before', {
        scrollTrigger: {
            trigger: timelineSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        },
        backgroundPosition: '0 100px',
        ease: 'none'
    });
    
    // Interactive hover effects for timeline items
    timelineItems.forEach((item) => {
        const content = item.querySelector('.timeline-content');
        const dot = item.querySelector('.timeline-dot');
        
        // Mouse enter effect
        content.addEventListener('mouseenter', () => {
            // Create a glowing effect on dot
            gsap.to(dot, {
                backgroundColor: 'var(--primary-color)',
                boxShadow: '0 0 25px rgba(109, 40, 217, 0.8)',
                scale: 1.5,
                duration: 0.3
            });
            
            // Highlight the connector line
            gsap.to(item.querySelector('::after'), {
                backgroundColor: 'var(--primary-color)',
                height: '4px',
                duration: 0.3
            });
        });
        
        // Mouse leave effect
        content.addEventListener('mouseleave', () => {
            // Revert dot styles
            gsap.to(dot, {
                backgroundColor: 'var(--accent-color)',
                boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)',
                scale: 1,
                duration: 0.3
            });
            
            // Revert connector line
            gsap.to(item.querySelector('::after'), {
                backgroundColor: 'var(--accent-color)',
                height: '2px',
                duration: 0.3
            });
        });
    });
    
    // Scroll-activated progress indicator
    const updateTimelineProgress = () => {
        const timelineSectionTop = timelineSection.getBoundingClientRect().top;
        const timelineSectionHeight = timelineSection.offsetHeight;
        const windowHeight = window.innerHeight;
        
        // Calculate how much of the timeline section is visible
        let progress = 0;
        
        if (timelineSectionTop < windowHeight) {
            // Timeline section is entering the viewport
            if (timelineSectionTop + timelineSectionHeight < windowHeight) {
                // Timeline section is fully visible
                progress = 1;
            } else {
                // Timeline section is partially visible
                progress = (windowHeight - timelineSectionTop) / timelineSectionHeight;
            }
        }
        
        // Update progress visibility
        timelineItems.forEach((item, index) => {
            const itemProgress = (index + 1) / timelineItems.length;
            
            if (progress >= itemProgress) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    };
    
    // Listen for scroll events
    window.addEventListener('scroll', updateTimelineProgress);
    
    // Initial check
    updateTimelineProgress();
}); 