import * as THREE from "https://cdn.skypack.dev/three@0.152.2";

const canvas = document.getElementById("hero-bg");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / canvas.offsetHeight,
  0.1,
  1000
);
camera.position.z = 120;

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, canvas.offsetHeight);

// ===== POINT GRID =====
const rows = 120;
const cols = 240;
const geometry = new THREE.BufferGeometry();
const positions = [];
const colors = [];

for (let x = 0; x < cols; x++) {
  for (let y = 0; y < rows; y++) {
    positions.push(
      (x - cols / 2) * 1.2,
      (y - rows / 2) * 1.2,
      0
    );

    const color = new THREE.Color().setHSL(
      0.55 + y / rows * 0.1,
      0.8,
      0.6
    );
    colors.push(color.r, color.g, color.b);
  }
}

geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
  size: 0.6,
  vertexColors: true,
  transparent: true,
  opacity: 0.65
});

const points = new THREE.Points(geometry, material);
scene.add(points);

// ===== ANIMATION =====
let t = 0;

function animate() {
  t += 0.01;
  const pos = geometry.attributes.position.array;

  let i = 0;
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      pos[i + 2] =
        Math.sin(x * 0.15 + t) * 6 +
        Math.sin(y * 0.12 + t) * 6;
      i += 3;
    }
  }

  geometry.attributes.position.needsUpdate = true;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

// ===== RESIZE =====
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, canvas.offsetHeight);
  camera.aspect = window.innerWidth / canvas.offsetHeight;
  camera.updateProjectionMatrix();
});
