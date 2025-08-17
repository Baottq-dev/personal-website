// Particle system for the hero section
document.addEventListener('DOMContentLoaded', () => {
    // Check if particles.js is loaded
    if (typeof particlesJS === 'undefined') {
        console.error('Particles.js is not loaded!');
        return;
    }
    
    // Initialize particles.js
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": ["#6d28d9", "#8b5cf6", "#10b981"]
            },
            "shape": {
                "type": ["circle", "triangle"],
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                },
                "polygon": {
                    "nb_sides": 5
                }
            },
            "opacity": {
                "value": 0.5,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 2,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#8b5cf6",
                "opacity": 0.2,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 1,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": true,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "repulse"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "bubble": {
                    "distance": 400,
                    "size": 40,
                    "duration": 2,
                    "opacity": 8,
                    "speed": 3
                },
                "repulse": {
                    "distance": 100,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                },
                "remove": {
                    "particles_nb": 2
                }
            }
        },
        "retina_detect": true
    });
    
    // Make particles responsive to scroll depth
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const st = window.pageYOffset || document.documentElement.scrollTop;
        const scrollDepth = st / (document.body.scrollHeight - window.innerHeight);
        
        // Adjust particle properties based on scroll position
        if (typeof pJSDom !== 'undefined' && pJSDom.length > 0) {
            // Decrease particle opacity as user scrolls down
            const newOpacity = Math.max(0.1, 0.5 - scrollDepth * 0.5);
            pJSDom[0].pJS.particles.opacity.value = newOpacity;
            
            // Adjust movement speed
            const newSpeed = Math.max(0.2, 1 - scrollDepth * 0.8);
            pJSDom[0].pJS.particles.move.speed = newSpeed;
            
            // Update particles
            pJSDom[0].pJS.fn.particlesRefresh();
        }
        
        lastScrollTop = st <= 0 ? 0 : st;
    });
}); 