import './style.css';
import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x6b4a7a);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);

renderer.render(scene, camera);

const donut_geo = new THREE.TorusGeometry(10, 3, 16, 100);
const donut_tex = new THREE.MeshBasicMaterial({ color: 0x7fb069 });
const donut = new THREE.Mesh(donut_geo, donut_tex);
scene.add(donut);

let time = 0;
donut.position.set(0, 0, 0);

camera.position.setZ(45);

function moveCamera() {
    const t = document.body.getBoundingClientRect().top;

    camera.position.z = t * -0.01;
    camera.position.x = t * -0.0000;
    camera.rotation.y = t * -0.0000;
}

document.body.onscroll = moveCamera;
moveCamera();

function animate() {
    time += 0.01;
    
    donut.rotation.x += 0.01;
    donut.rotation.y += 0.01;
    
    donut.position.x = Math.sin(time) * 5;
    donut.position.y = Math.cos(time * 0.7) * 4;
    donut.position.z = Math.sin(time * 0.5) * 3;

    renderer.render(scene, camera);
}

animate();

