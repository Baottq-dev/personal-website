// Subtle audio feedback for user interactions
document.addEventListener('DOMContentLoaded', () => {
    // Create audio context
    let audioContext;
    let isMuted = false;
    
    // Create audio toggle button
    const audioToggle = document.createElement('button');
    audioToggle.classList.add('audio-toggle');
    audioToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
    document.body.appendChild(audioToggle);
    
    // Style audio toggle
    audioToggle.style.position = 'fixed';
    audioToggle.style.bottom = '20px';
    audioToggle.style.right = '20px';
    audioToggle.style.width = '40px';
    audioToggle.style.height = '40px';
    audioToggle.style.borderRadius = '50%';
    audioToggle.style.background = 'var(--dark-color)';
    audioToggle.style.color = 'var(--light-color)';
    audioToggle.style.border = '1px solid rgba(255, 255, 255, 0.2)';
    audioToggle.style.display = 'flex';
    audioToggle.style.justifyContent = 'center';
    audioToggle.style.alignItems = 'center';
    audioToggle.style.cursor = 'pointer';
    audioToggle.style.zIndex = '1000';
    audioToggle.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    audioToggle.style.transition = 'all 0.3s ease';
    
    // Hover effect
    audioToggle.addEventListener('mouseenter', () => {
        audioToggle.style.background = 'var(--primary-color)';
        audioToggle.style.transform = 'translateY(-3px)';
        audioToggle.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
    });
    
    audioToggle.addEventListener('mouseleave', () => {
        audioToggle.style.background = 'var(--dark-color)';
        audioToggle.style.transform = 'translateY(0)';
        audioToggle.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
    
    // Initialize Audio Context when user interacts
    const initAudio = () => {
        if (!audioContext) {
            // Create audio context
            try {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
                console.log('Audio context initialized');
            } catch (e) {
                console.error('Web Audio API is not supported in this browser');
                return false;
            }
            return true;
        }
        return true;
    };
    
    // Toggle mute/unmute
    audioToggle.addEventListener('click', () => {
        isMuted = !isMuted;
        
        if (isMuted) {
            audioToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else {
            audioToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
            // Play a test sound
            playSound('click', 0.5);
        }
    });
    
    // Sound types
    const sounds = {
        hover: {
            frequency: 2000,
            type: 'sine',
            volume: 0.05,
            duration: 0.1
        },
        click: {
            frequency: 1200,
            type: 'sine',
            volume: 0.1,
            duration: 0.15
        },
        success: {
            frequency: 800,
            type: 'sine',
            volume: 0.1,
            duration: 0.2,
            ramp: true
        },
        transition: {
            frequency: 300,
            type: 'triangle',
            volume: 0.08,
            duration: 0.3
        }
    };
    
    // Play a sound
    const playSound = (type, volumeModifier = 1) => {
        if (isMuted || !initAudio()) return;
        
        const sound = sounds[type];
        if (!sound) return;
        
        try {
            // Create oscillator
            const oscillator = audioContext.createOscillator();
            oscillator.type = sound.type;
            oscillator.frequency.value = sound.frequency;
            
            // Create gain node for volume control
            const gainNode = audioContext.createGain();
            gainNode.gain.value = sound.volume * volumeModifier;
            
            // Connect nodes
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Start oscillator
            oscillator.start();
            
            // Frequency ramp for more interesting sounds
            if (sound.ramp) {
                oscillator.frequency.exponentialRampToValueAtTime(
                    sound.frequency * 1.5,
                    audioContext.currentTime + sound.duration * 0.5
                );
            }
            
            // Volume fade out
            gainNode.gain.exponentialRampToValueAtTime(
                0.00001,
                audioContext.currentTime + sound.duration
            );
            
            // Stop oscillator after duration
            setTimeout(() => {
                oscillator.stop();
                oscillator.disconnect();
                gainNode.disconnect();
            }, sound.duration * 1000);
        } catch (e) {
            console.error('Error playing sound:', e);
        }
    };
    
    // Add sound to interactive elements
    const addSoundToElements = () => {
        // Find all interactive elements
        const interactiveElements = document.querySelectorAll(
            'a, button, .btn, .project-card, .timeline-content, .skill-item, .theme-toggle'
        );
        
        interactiveElements.forEach(el => {
            // Hover sound
            el.addEventListener('mouseenter', () => {
                playSound('hover', 0.3);
            });
            
            // Click sound
            el.addEventListener('click', () => {
                playSound('click');
            });
        });
        
        // Navigation links for transition sound
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                playSound('transition');
            });
        });
        
        // Success sound for form submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', () => {
                playSound('success');
            });
        }
    };
    
    // Initialize sounds with a slight delay to ensure DOM is ready
    setTimeout(addSoundToElements, 1000);
}); 