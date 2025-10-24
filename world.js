let scene, camera, renderer, roads = [];

function init() {
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1, 1000
    );
    camera.position.set(0, 10, 20);

    // Renderer
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("gameCanvas") });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.position.set(50, 100, 50);
    scene.add(sun);

    createCity();

    animate();
}

function createBuilding(x, z, w, h, d) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    const material = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const building = new THREE.Mesh(geometry, material);
    building.position.set(x, h / 2, z);
    building.castShadow = building.receiveShadow = true;
    scene.add(building);
}

function createRoad(x, z, w, d) {
    const geometry = new THREE.BoxGeometry(w, 0.1, d);
    const material = new THREE.MeshStandardMaterial({ color: 0x222222 });
    const road = new THREE.Mesh(geometry, material);
    road.position.set(x, 0, z);
    scene.add(road);
    roads.push(road);
}

function createCity() {
    // Roads
    createRoad(0, 0, 200, 10);
    createRoad(0, -20, 200, 10);
    createRoad(0, 20, 200, 10);

    // Buildings (Left + Right blocks)
    for (let x = -80; x <= 80; x += 40) {
        createBuilding(x, -40, 30, 30, 30);
        createBuilding(x, 40, 30, 30, 30);
    }
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

init();
