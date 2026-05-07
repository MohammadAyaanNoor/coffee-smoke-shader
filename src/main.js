import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import smokeVertexShader from '../src/shaders/coffeeSmoke/vertexShader.vert'
import smokeFragmentShader from '../src/shaders/coffeeSmoke/fragmentShader.frag'


const gltfLoader = new GLTFLoader()
const textureLoader = new THREE.TextureLoader();
const perlinTexture = textureLoader.load('/static/textures/perlin.png')
perlinTexture.wrapS = THREE.RepeatWrapping
perlinTexture.wrapT = THREE.RepeatWrapping

const canvas = document.querySelector('.webgl');

const scene = new THREE.Scene();


const smokeGeometry = new THREE.PlaneGeometry(1,1,16,64);
smokeGeometry.translate(0,0.5,0);
smokeGeometry.scale(1.5,6,1.5)
const smokeMaterial = new THREE.ShaderMaterial({
  vertexShader:smokeVertexShader,
  fragmentShader:smokeFragmentShader,
  uniforms:{
    uTime : new THREE.Uniform(0),
    uTexture :new THREE.Uniform(perlinTexture)
  },
  side: THREE.DoubleSide,
  transparent:true,
  depthWrite:false,
  // wireframe:true
})
const smoke = new THREE.Mesh(smokeGeometry,smokeMaterial)
smoke.position.y = 1.83

scene.add(smoke)

gltfLoader.load('/static/models/bakedModel.glb',(gltf)=>{
  scene.add(gltf.scene)
})

const sizes ={
  width: window.innerWidth,
  height: window.innerHeight
}

window.addEventListener('resize',()=>{
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
})

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.x= 4;
camera.position.y = 6;
camera.position.z = 4;
scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const clock = new THREE.Clock();

function tick(){
  const elapsedTime = clock.getElapsedTime();
  smokeMaterial.uniforms.uTime.value = elapsedTime;
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
}
tick();