 import * as THREE from "three";

(() => {
    async function start() {
        let element = document.getElementById("threejscontainer");

        console.log("The element is: ", element)

        console.log(THREE);

        element.innerText = "Hello Three.js World"
    }

    start()
    
})()
