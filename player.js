let player, playerSpeed = 0.15;
let velocityY = 0;
const GRAVITY = -0.01;

function createPlayer() {
    const body = new THREE.CapsuleGeometry(1, 2, 4, 8);
    const material = new THREE.MeshStandardMaterial({ color: 0x777777 });
    
    player = new THREE.Mesh(body, material);
    player.position.set(0, 2, 0);
    scene.add(player);
}

const keys = {};
document.addEventListener('keydown', (e) => keys[e.key.toLowerCase()] = true);
document.addEventListener('keyup', (e) => keys[e.key.toLowerCase()] = false);

function updatePlayer() {
    let forward = 0;
    let strafe = 0;

    if (keys['w']) forward += 1;
    if (keys['s']) forward -= 1;
    if (keys['a']) strafe -= 1;
    if (keys['d']) strafe += 1;

    const dir = new THREE.Vector3(strafe, 0, forward).normalize();
    
    if (dir.length() > 0) {
        const walkAngle = Math.atan2(dir.x, dir.z);
        player.rotation.y = walkAngle;
        player.position.x += Math.sin(player.rotation.y) * playerSpeed;
        player.position.z += Math.cos(player.rotation.y) * playerSpeed;
    }

    // Gravity
    velocityY += GRAVITY;
    player.position.y += velocityY;

    if (player.position.y < 2) {
        player.position.y = 2;
        velocityY = 0;
    }

    updateCamera();
}

function updateCamera() {
    const dist = 6;
    const height = 4;

    camera.position.x = player.position.x - Math.sin(player.rotation.y) * dist;
    camera.position.z = player.position.z - Math.cos(player.rotation.y) * dist;
    camera.position.y = player.position.y + height;

    camera.lookAt(player.position);
}
