import * as THREE from "three";

export function mountCanvas(host: HTMLDivElement, theme: "light" | "dark") {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 2;
  let disposed = false;
  const texture = new THREE.TextureLoader().load("/textures/smoke-element.png", render);
  texture.colorSpace = THREE.SRGBColorSpace;
  const geometry = new THREE.PlaneGeometry(1, 1);
  const material = new THREE.MeshBasicMaterial({
    color: theme === "dark" ? 0x4c4139 : 0xa99f94,
    map: texture,
    opacity: theme === "dark" ? 0.39 : 0.22,
    transparent: true,
    depthWrite: false,
  });
  // Offset broad wisps rather than rotating the entire field as one spiral.
  const wisps = Array.from({ length: 22 }, (_, index) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.z = Math.random() * Math.PI * 2;
    scene.add(mesh);
    return {
      mesh,
      angle: index * 2.4,
      radius: 0.24 + Math.random() * 0.86,
      size: 0.85 + Math.random() * 0.75,
    };
  });

  // Overlapping wisps form one curling crest, leaving the opposite side open.
  const crest = material.clone();
  crest.color.set(theme === "dark" ? 0x554940 : 0xb6aaa0);
  const curls = Array.from({ length: 7 }, () => {
    const mesh = new THREE.Mesh(geometry, crest);
    mesh.renderOrder = 1;
    scene.add(mesh);
    return mesh;
  });

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let elapsed = 0;
  let previous = 0;
  let frame = 0;

  function render() {
    if (!disposed) renderer.render(scene, camera);
  }

  function positionWisps() {
    const aspect = camera.right;
    for (const wisp of wisps) {
      const angle = wisp.angle + elapsed * 0.042;
      wisp.mesh.position.set(Math.cos(angle) * wisp.radius * aspect, Math.sin(angle) * wisp.radius, 0);
      wisp.mesh.scale.setScalar(wisp.size * Math.max(0.7, Math.sqrt(aspect)));
    }
    const pixel = 2 / Math.max(1, host.clientHeight);
    curls.forEach((mesh, index) => {
      const along = index / (curls.length - 1);
      const swell = Math.sin(elapsed * 0.15 + along * 2);
      const angle = elapsed * 0.057 + along * 2.7 + 0.5;
      const radius = (106 + 48 * along + 9 * swell) * pixel;
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.86, 0.2);
      mesh.rotation.z = angle + Math.PI / 2 + 0.12 * swell;
      mesh.scale.set((210 - 70 * along) * pixel, (126 - 66 * along) * pixel, 1);
    });
    render();
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    camera.right = width / Math.max(1, height);
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    positionWisps();
  }

  function animate(now: number) {
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    elapsed += delta;
    for (const { mesh } of wisps) mesh.rotation.z += delta * 0.024;
    positionWisps();
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    if (!motion.matches && !document.hidden) frame = requestAnimationFrame(animate);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  updateMotion();
  motion.addEventListener("change", updateMotion);
  document.addEventListener("visibilitychange", updateMotion);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    motion.removeEventListener("change", updateMotion);
    document.removeEventListener("visibilitychange", updateMotion);
    geometry.dispose();
    crest.dispose();
    material.dispose();
    texture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
