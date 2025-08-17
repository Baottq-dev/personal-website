// Three.js animated background
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('three-bg');
    
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('Three.js is not loaded!');
        return;
    }
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    // Light setup
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0x6d28d9, 2, 100);
    pointLight1.position.set(10, 20, 30);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x10b981, 2, 100);
    pointLight2.position.set(-20, -10, 20);
    scene.add(pointLight2);
    
    // Create wave geometry
    const waveGeometry = new THREE.PlaneGeometry(100, 100, 50, 50);
    
    // Custom shader material
    const waveMaterial = new THREE.ShaderMaterial({
        uniforms: {
            time: { value: 0 },
            colorA: { value: new THREE.Color(0x6d28d9) },
            colorB: { value: new THREE.Color(0x10b981) }
        },
        vertexShader: `
            uniform float time;
            varying vec2 vUv;
            varying float vElevation;
            
            void main() {
                vUv = uv;
                
                vec4 modelPosition = modelMatrix * vec4(position, 1.0);
                
                // Create waves
                float elevation = sin(modelPosition.x * 2.0 + time * 0.5) * 
                                sin(modelPosition.y * 2.0 + time * 0.5) * 
                                0.5;
                                
                modelPosition.z = elevation;
                
                vElevation = elevation;
                
                vec4 viewPosition = viewMatrix * modelPosition;
                vec4 projectedPosition = projectionMatrix * viewPosition;
                
                gl_Position = projectedPosition;
            }
        `,
        fragmentShader: `
            uniform vec3 colorA;
            uniform vec3 colorB;
            varying vec2 vUv;
            varying float vElevation;
            
            void main() {
                float mixStrength = (vElevation + 0.5) * 0.8;
                vec3 color = mix(colorA, colorB, mixStrength);
                
                gl_FragColor = vec4(color, 0.6);
            }
        `,
        transparent: true,
        wireframe: false
    });
    
    // Create mesh
    const waves = new THREE.Mesh(waveGeometry, waveMaterial);
    waves.rotation.x = -Math.PI / 2;
    scene.add(waves);
    
    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    // Animation loop
    const clock = new THREE.Clock();
    
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();
        
        // Update shader time uniform
        waveMaterial.uniforms.time.value = elapsedTime;
        
        // Smooth mouse tracking
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        
        // Rotate based on mouse position
        waves.rotation.z = targetX * 0.2;
        waves.rotation.y = targetY * 0.2;
        
        // Render scene
        renderer.render(scene, camera);
        
        requestAnimationFrame(animate);
    };
    
    animate();
}); 