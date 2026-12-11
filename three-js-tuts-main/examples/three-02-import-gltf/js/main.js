/* 
glTF import:
- glTF loader imported + enabled
-Global variable added to store dog gltf
-Two directional lights added to view glTF
- Added HELPERS to debug light position (disable after you place them)
-glTF imported from blender (not it is an *embedded* .glTF file, not .glb)
-Changed material on sphere from BASIC to STANDARD so that the geometry catches light
*/


//~~~~~~~Import Three.js (also linked to as an import map in the HTML)~~~~~~
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';



// ~~~~~~~~~~~~~~~~ Declare Global Variables~~~~~~~~~~~~~~~~
let scene, camera, renderer, sphere, dog, mixer;
let actionPant, actionTail;


// ~~~~~~~~~~~~~~~~ Initialize Scene in init() ~~~~~~~~~~~~~~~~
function init() {

    // ~~~~~~Set up scene, camera, + renderer ~~~~~~

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x012387);
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);


    // ~~~~~~ Add Lights ~~~~~~
    // Add helpers to debug the lights' position - COMMENT OUT WHEN DONE placing the light! https://threejs.org/docs/#api/en/helpers/DirectionalLightHelper

    // ~~ add directional light 
    const lightRight = new THREE.DirectionalLight(0xffffff, 3);
    lightRight.position.set(3, 4, 5);
    scene.add(lightRight);

    const helperRight = new THREE.DirectionalLightHelper(lightRight, 5);
    scene.add(helperRight); // comment out when done placing light


    // ~~ add directional light 
    const lightLeft = new THREE.DirectionalLight(0xff00000, 3);
    lightLeft.position.set(-3, 4, 5);
    scene.add(lightLeft);

    const helperLeft = new THREE.DirectionalLightHelper(lightLeft, 5);
    scene.add(helperLeft); // comment out when done placing light






    // ~~~~~~ Initiate add-ons ~~~~~~

    const controls = new OrbitControls(camera, renderer.domElement);
    const loader = new GLTFLoader(); // to load 3d models



    // ~~~~~~ Create Geometry ~~~~~~

    // ---> create sphere
    const geometry = new THREE.SphereGeometry(0.25, 32, 16);

    // -> change material from Basic to standard for geometry to capture lights
    // const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });

    const texture = new THREE.TextureLoader().load('textures/animalPrint-crop-512.png');

    const material = new THREE.MeshStandardMaterial({ map: texture });
    // texture.minFilter = THREE.LinearFilter; // makes image sharper but aliased

    sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);


    // --> Load glTF
    // load dog model
    loader.load('assets/dog_shiny.gltf', function (gltf) {
        dog = gltf.scene;
        scene.add(dog);
        dog.scale.set(2, 2, 2); // scale your model
        dog.position.y = -2; // set initial position

        mixer = new THREE.AnimationMixer(dog);
        const clips = gltf.animations;
        
        const clipPant = THREE.AnimationClip.findByName(clips, 'pant');
        actionPant = mixer.clipAction(clipPant);
        // actionPant.play();

        const clipTail = THREE.AnimationClip.findByName(clips, 'tail');
        actionTail = mixer.clipAction(clipTail);
        actionTail.play()
    });


// ~~~~~~~~~~~~~ event listener
let mousedown = false;

document.querySelector("body").addEventListener("mousedown", () => {
    if (actionPant) {
        actionPant.play();
        actionPant.paused = false;
    }
    mousedown = true;
});

document.querySelector("body").addEventListener("mouseup", () => {
    if (actionPant) {
        // actionPant.paused();
        actionPant.paused = true;
    }
    mousedown = false;
});

document.querySelector("body").addEventListener("mousemove", () => {
    if (mousedown == true) {
     console.log("mousemove");   
    }
    sphere.rotation.y += 0.7;
});

    // ~~~~~~Position Camera~~~~~~
    camera.position.z = 5;


}


// ~~~~~~~~~~~~~~~~ Animation Loop ~~~~~~~~~~~~~~~~
// (similar to draw loop in p5.js, updates every frame)

const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate); // start loop by with frame update
    if (mixer) mixer.update(clock.getDelta());
    // →→→→→→ add your animation here ↓↓↓↓

    sphere.rotation.x += 0.007;
    sphere.rotation.y += 0.007;

    sphere.position.x = Math.sin(Date.now()/2000) * 2;
    sphere.position.y = Math.sin(Date.now()/1000) * 2;
    sphere.position.z = Math.sin(Date.now()/2000) * 2;

    // if (dog) {
    //     // dog.rotation.x += 0.007;
    //     dog.rotation.y = Math.sin(Date.now()/500);
    // }

    // moredog.update(clock.getDelta());
    // always end animation loop with renderer
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

}

window.addEventListener('resize', onWindowResize, false);

init(); // execute initialize function
animate(); // execute animation function

