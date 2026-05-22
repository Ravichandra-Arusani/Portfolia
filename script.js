// Initialize Three.js scene (one persistent scene)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 0);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Add ambient light
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

// Add directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Create main 3D object (hero-focused, not background decor) - larger and more prominent
const geometry = new THREE.OctahedronGeometry(2, 0);
const material = new THREE.MeshPhongMaterial({ color: 0xe50914, shininess: 100, transparent: true, opacity: 0.8 });
const mainObject = new THREE.Mesh(geometry, material);
scene.add(mainObject);

// Add wireframe for better visibility
const wireframeGeometry = new THREE.OctahedronGeometry(2.1, 0);
const wireframeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
mainObject.add(wireframe);

// Position object for hero focus
mainObject.position.set(0, 0, -2);
mainObject.rotation.set(0.5, 0.5, 0);

// Camera initial position - closer for more impact
camera.position.set(0, 0, 8);
camera.lookAt(mainObject.position);

// Scroll value as driver
let scrollY = 0;
let scrollFactor = 0;
let targetScrollFactor = 0;

// Smoothing variables
let currentCameraZ = 5;
let currentCameraY = 0;
let currentObjectRotationY = 0;
let currentObjectRotationX = 0.5;

// Section-aware transitions
let currentSection = 'hero';

// Get section positions
function getSectionPositions() {
    const sections = ['hero', 'about', 'projects', 'contact'];
    const positions = {};
    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            positions[section] = element.offsetTop;
        }
    });
    return positions;
}

// Scroll event listener
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    targetScrollFactor = scrollY / maxScroll;

    // Detect current section
    const sectionPositions = getSectionPositions();
    if (scrollY < sectionPositions.about) {
        currentSection = 'hero';
    } else if (scrollY < sectionPositions.projects) {
        currentSection = 'about';
    } else if (scrollY < sectionPositions.contact) {
        currentSection = 'projects';
    } else {
        currentSection = 'contact';
    }
});

// Animation loop (always running)
function animate() {
    requestAnimationFrame(animate);

    // Smooth scroll factor interpolation
    scrollFactor += (targetScrollFactor - scrollFactor) * 0.05;

    // Camera-based scroll transition - more pronounced
    const baseZ = 8;
    const baseY = 0;
    const scrollMultiplier = 6;

    currentCameraZ += (baseZ - scrollFactor * scrollMultiplier - currentCameraZ) * 0.05;
    currentCameraY += (baseY + scrollFactor * 2 - currentCameraY) * 0.05;

    camera.position.z = currentCameraZ;
    camera.position.y = currentCameraY;
    camera.lookAt(mainObject.position);

    // Object transformation on scroll - more noticeable
    currentObjectRotationY += (scrollFactor * 4 - currentObjectRotationY) * 0.03;
    currentObjectRotationX += (0.5 + scrollFactor * 1 - currentObjectRotationX) * 0.03;

    mainObject.rotation.y = currentObjectRotationY;
    mainObject.rotation.x = currentObjectRotationX;

    // Section-aware behaviors - more distinct and noticeable
    switch (currentSection) {
        case 'hero':
            // Breathing effect
            mainObject.scale.setScalar(1 + Math.sin(Date.now() * 0.002) * 0.2);
            mainObject.material.color.setHex(0xe50914);
            break;
        case 'about':
            // Continuous rotation around Z axis
            mainObject.rotation.z += 0.01;
            mainObject.scale.setScalar(1.1);
            mainObject.material.color.setHex(0xff6b35);
            break;
        case 'projects':
            // Side-to-side movement and color change
            mainObject.position.x = Math.sin(scrollFactor * 20) * 1.5;
            mainObject.scale.setScalar(1.2);
            mainObject.material.color.setHex(0x4ecdc4);
            break;
        case 'contact':
            // Fade out and scale down
            mainObject.material.opacity = Math.max(0.1, 1 - scrollFactor * 2);
            mainObject.scale.setScalar(Math.max(0.5, 1.3 - scrollFactor * 2));
            mainObject.material.color.setHex(0x45b7d1);
            break;
    }

    renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
