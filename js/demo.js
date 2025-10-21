// demo.js — minimal three.js scene that simulates a bobbing boat (camera on a floating platform).
// This is a starter. For real WebXR, integrate WebXRManager and controllers.

(() => {
  const canvas = document.getElementById('demoCanvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);

  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 2, 5);

  // light
  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5,10,7.5);
  scene.add(light);

  // simple water plane
  const waterGeo = new THREE.PlaneGeometry(20,20, 32,32);
  const waterMat = new THREE.MeshStandardMaterial({ color:0x2ea8d8, roughness:0.6, metalness:0.1 });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI/2;
  water.position.y = 0;
  scene.add(water);

  // boat (a simple box hull + cone mast)
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.4, 0.6),
    new THREE.MeshStandardMaterial({ color:0x8b5a2b })
  );
  hull.position.y = 0.35;
  scene.add(hull);

  const mast = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.9, 8),
    new THREE.MeshStandardMaterial({ color:0xffffff })
  );
  mast.position.set(0, 0.9, 0);
  scene.add(mast);

  // simple skybox-ish light ambient
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  // responsiveness
  function resizeRendererToDisplaySize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    return needResize;
  }

  // bobbing motion
  let t = 0;
  let motionEnabled = false;
  document.getElementById('btn-toggle').addEventListener('click', () => motionEnabled = !motionEnabled);

  function animate() {
    resizeRendererToDisplaySize();
    t += 0.01;
    const bob = Math.sin(t * 1.4) * 0.12 + Math.sin(t * 0.6) * 0.06;
    const roll = Math.sin(t * 0.7) * 0.03;
    hull.position.y = 0.35 + (motionEnabled ? bob : 0);
    hull.rotation.z = (motionEnabled ? roll : 0);
    // camera slightly follows hull
    camera.position.x = Math.sin(t * 0.2) * 0.2;
    camera.position.y = 2 + (motionEnabled ? bob*0.3 : 0);
    camera.lookAt(hull.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();
})();
