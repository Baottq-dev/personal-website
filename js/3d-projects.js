// Interactive 3D project showcase
document.addEventListener('DOMContentLoaded', () => {
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('Three.js is not loaded!');
        return;
    }
    
    // Prepare each project card for 3D transformation
    const projectCards = document.querySelectorAll('.project-card');
    
    if (projectCards.length === 0) {
        console.warn('No project cards found to enhance with 3D effects.');
        return;
    }
    
    // Create 3D canvas for each project
    projectCards.forEach((card, index) => {
        // Create container for 3D canvas
        const container = document.createElement('div');
        container.classList.add('project-canvas-container');
        
        // Insert after image
        const imageContainer = card.querySelector('.project-image');
        
        if (!imageContainer) {
            console.warn(`Project card ${index} doesn't have an image container`);
            return;
        }
        
        // Get image source
        const imageSrc = imageContainer.querySelector('img')?.src;
        
        if (!imageSrc) {
            console.warn(`Project card ${index} doesn't have an image source`);
            return;
        }
        
        // Create scene
        const scene = new THREE.Scene();
        
        // Create camera
        const camera = new THREE.PerspectiveCamera(
            75,
            imageContainer.clientWidth / imageContainer.clientHeight,
            0.1,
            1000
        );
        camera.position.z = 1.5;
        
        // Create renderer
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });
        renderer.setSize(imageContainer.clientWidth, imageContainer.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        
        // Create container for renderer
        container.appendChild(renderer.domElement);
        imageContainer.appendChild(container);
        
        // Load texture
        const textureLoader = new THREE.TextureLoader();
        const texture = textureLoader.load(imageSrc);
        
        // Create plane geometry for project image
        const geometry = new THREE.PlaneGeometry(1, 0.6, 32, 32);
        
        // Create shader material
        const material = new THREE.ShaderMaterial({
            uniforms: {
                time: { value: 0 },
                uTexture: { value: texture },
                mouse: { value: new THREE.Vector2(0, 0) },
                hoverState: { value: 0 },
                resolution: { 
                    value: new THREE.Vector2(
                        imageContainer.clientWidth, 
                        imageContainer.clientHeight
                    ) 
                }
            },
            vertexShader: `
                uniform float time;
                uniform float hoverState;
                uniform vec2 mouse;
                
                varying vec2 vUv;
                varying float vDistortion;
                
                void main() {
                    vUv = uv;
                    
                    // Distortion factor based on hover
                    float distortion = 0.0;
                    
                    // Create wave effect
                    vec3 pos = position;
                    
                    // Add hover distortion
                    float dist = distance(uv, vec2(0.5));
                    float mouseEffect = hoverState * (1.0 - dist) * 0.1;
                    
                    // Mouse distortion - push from center based on mouse position
                    vec2 mousePos = mouse - 0.5;
                    float mouseDistX = mousePos.x * (uv.x - 0.5) * hoverState * 0.05;
                    float mouseDistY = mousePos.y * (uv.y - 0.5) * hoverState * 0.05;
                    
                    // Apply distortion
                    pos.z += mouseEffect + mouseDistX + mouseDistY;
                    
                    vDistortion = mouseEffect + mouseDistX + mouseDistY;
                    
                    // Output position
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform sampler2D uTexture;
                uniform float time;
                uniform float hoverState;
                
                varying vec2 vUv;
                varying float vDistortion;
                
                void main() {
                    // Get texture
                    vec2 uv = vUv;
                    
                    // Add chromatic aberration based on hover state
                    float r = texture2D(uTexture, uv + vec2(vDistortion * 0.01, 0.0)).r;
                    float g = texture2D(uTexture, uv).g;
                    float b = texture2D(uTexture, uv - vec2(vDistortion * 0.01, 0.0)).b;
                    
                    vec3 color = vec3(r, g, b);
                    
                    // Apply slight vignette effect
                    float vignetteStrength = 0.8;
                    float vignette = smoothstep(0.0, vignetteStrength, distance(vUv, vec2(0.5)));
                    color = mix(color, color * (1.0 - vignette * 0.2), 0.5);
                    
                    // Output color with full opacity
                    gl_FragColor = vec4(color, 1.0);
                }
            `,
            transparent: true
        });
        
        // Create mesh
        const projectMesh = new THREE.Mesh(geometry, material);
        scene.add(projectMesh);
        
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);
        
        // Track mouse for hover effect
        let mouse = new THREE.Vector2(0, 0);
        let targetMouse = new THREE.Vector2(0, 0);
        
        // Mouse movement
        imageContainer.addEventListener('mousemove', (e) => {
            const rect = imageContainer.getBoundingClientRect();
            targetMouse.x = (e.clientX - rect.left) / rect.width;
            targetMouse.y = 1.0 - (e.clientY - rect.top) / rect.height; // Invert Y
        });
        
        // Hover state
        let hoverState = 0;
        let targetHoverState = 0;
        
        imageContainer.addEventListener('mouseenter', () => {
            targetHoverState = 1;
            
            // Hide the original image
            const img = imageContainer.querySelector('img');
            if (img) {
                img.style.opacity = 0;
            }
            
            // Show canvas
            container.style.opacity = 1;
        });
        
        imageContainer.addEventListener('mouseleave', () => {
            targetHoverState = 0;
            
            // Show the original image again
            const img = imageContainer.querySelector('img');
            if (img) {
                img.style.opacity = 1;
            }
            
            // Hide canvas
            container.style.opacity = 0;
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = imageContainer.clientWidth / imageContainer.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(imageContainer.clientWidth, imageContainer.clientHeight);
            material.uniforms.resolution.value.set(
                imageContainer.clientWidth,
                imageContainer.clientHeight
            );
        });
        
        // Animation loop
        const clock = new THREE.Clock();
        
        function animate() {
            const elapsedTime = clock.getElapsedTime();
            
            // Update uniforms
            material.uniforms.time.value = elapsedTime;
            
            // Smooth mouse movement
            mouse.x += (targetMouse.x - mouse.x) * 0.1;
            mouse.y += (targetMouse.y - mouse.y) * 0.1;
            material.uniforms.mouse.value.copy(mouse);
            
            // Smooth hover state
            hoverState += (targetHoverState - hoverState) * 0.1;
            material.uniforms.hoverState.value = hoverState;
            
            // Render scene
            renderer.render(scene, camera);
            
            // Rotate slightly based on mouse position
            projectMesh.rotation.x = (mouse.y - 0.5) * 0.2 * hoverState;
            projectMesh.rotation.y = (mouse.x - 0.5) * -0.3 * hoverState;
            
            requestAnimationFrame(animate);
        }
        
        // Initialize 3D elements
        animate();
        
        // Hide canvas initially and show only on hover
        container.style.position = 'absolute';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.transition = 'opacity 0.3s ease';
        container.style.opacity = '0';
        container.style.pointerEvents = 'none';
        container.style.zIndex = '2';
    });
}); 