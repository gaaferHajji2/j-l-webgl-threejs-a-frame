import * as THREE from "three";

async function start() {
  // let element = document.getElementById("threejscontainer");

  let renderer, scene, container, camera;

  //  The parameter antialias smooths the lines and edges of the 3D objects,
  //improving the render quality.
  renderer = new THREE.WebGLRenderer({ antialias: true });

  //  In this case, we are telling Three.js that our 3D viewport will fill the browser’s
  // window innerWidth and innerHeight sizes, filling up our entire screen.
  renderer.setSize(window.innerWidth, window.innerHeight);

  // console.log("The element is: ", element);

  console.log(THREE);

  // element.innerText = "Hello Three.js World";

  container = document.querySelector("#threejscontainer")

  //  renderer.domElement is the <canvas> element Three.js creates when we run the 
  // following command: new THREE.WebGLRenderer().
  container.appendChild(renderer.domElement)

  // create the Three.js scene that will contain all the 3D elements
  scene = new THREE.Scene();

  //  the default position of any created object in Three.js is 
  // always 0,0,0 (the same goes for rotation, and the default value for scale is 1,1,1).
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)

  // move the camera a bit back in order to be able to see the center of the scene
  //  you can move the three axis simultaneously this way: camera.position.set(0,0,5);
  camera.position.z = 5;

  //  3D objects in Three.js are made from two components: geometry and material.
  //  The geometry part is the 3D shape of the object, made from 3D vertices connected by edges and faces.
  //  The material part is the color (and the other material properties such as transparency, reflection, and so on) 
  // and the texture of the object. 

  //  In the first line, we created a THREE.BoxGeometry, which is a cube primitive.  By primitives, 
  // we understand that they are the most basic 3D forms you can  have in the 3D space.
  // The numbers inside the ( ) are the dimensions of the cube: width (x), height (y), and depth (z) sizes.
  
  // A THREE.BoxGeometry can have additional parameters such  as widthSegments, heightSegments, and depthSegments, 
  // which are, basically, the number of segments of each axis. So a value of 2 on widthSegments will result in a 
  // cube with a section in the middle of the face in the x-axis.

  // It’s basically to increase the mesh’s “resolution” in case you need to deform the object or do something 
  // else on the cube’s geometry. It works the same way for heightSegments and depthSegments.
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })

  // By the way, mesh in 3D terminology is the definition of a collection of 3D vertices 
  // and polygons. In Three.js, it considers the material too. 
  const cube = new THREE.Mesh(geometry, material)

  // Three.js use radians in the angles, so Math.PI/4 is 45 or 0.7854 in the y axis.
  cube.rotation.set(0, Math.PI / 4, 0)

  scene.add(cube)

  renderer.render(scene, camera)
}

start();

console.log("main.js file loaded");
