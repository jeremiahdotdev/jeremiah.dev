import { Bodies, Body, Composite, Query, Engine, Sleeping, Vector } from "matter-js";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { blocks, referenceSize } from "./hero-block-layout";

export function mountBlockScene(canvas: HTMLCanvasElement, handles: HTMLDivElement, setReady: (ready: boolean) => void) {
  const hero = canvas.closest("section");
  if (!hero) return;
  const buttons = Array.from(handles.querySelectorAll("button"));
  let ready = false;
  function reveal() {
    if (ready) return;
    ready = true;
    setReady(true);
  }
  function conceal() {
    ready = false;
    setReady(false);
  }
  let renderer: THREE.WebGLRenderer;
  try {
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) return;
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    return;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
  camera.position.z = 1500;
  scene.add(new THREE.HemisphereLight(0xfff4e4, 0x766555, 1.9));
  const light = new THREE.DirectionalLight(0xfff2df, 2.2);
  light.position.set(-320, 500, 800);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.camera.far = 3500;
  light.shadow.normalBias = 0.15;
  scene.add(light);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: .22 }));
  ground.receiveShadow = true;
  scene.add(ground);
  const palette = getComputedStyle(canvas);
  const meshes = blocks.map(({ width, height, colorToken }) => {
    const color = palette.getPropertyValue(colorToken).trim();
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, 18, 3, 4),
      new THREE.MeshStandardMaterial({ color, roughness: .76 }));
    mesh.castShadow = true;
    mesh.rotation.set(.045, -.065, 0);
    scene.add(mesh);
    return mesh;
  });

  const engine = Engine.create({ enableSleeping: true, gravity: { x: 0, y: 0 } });
  let bodies: Body[] = [];
  let cursor: Body | undefined;
  let target: Vector | undefined;
  let frame = 0;
  let previousTime = 0;
  let accumulator = 0;
  const step = 1000 / 120;

  function draw() {
    bodies.forEach(({ position, angle }, i) => {
      meshes[i].position.x = position.x - camera.right;
      meshes[i].position.y = camera.top - position.y;
      meshes[i].rotation.z = -angle;
      buttons[i].style.transform = `translate(${position.x}px, ${position.y}px) translate(-50%, -50%) rotate(${angle}rad)`;
    });
    renderer.render(scene, camera);
    if (!renderer.getContext().isContextLost()) reveal();
  }

  function animate(time: number) {
    accumulator += Math.min(time - previousTime, 50);
    previousTime = time;
    while (accumulator >= step) {
      if (cursor && target) {
        const delta = Vector.sub(target, cursor.position);
        const distance = Vector.magnitude(delta);
        // Sweep quick mouse movements within this tick rather than letting
        // the collider trail behind the visible cursor or skip thin blocks.
        const slices = Math.max(1, Math.min(32, Math.ceil(distance / (cursor.circleRadius || 10))));
        const movement = Vector.mult(delta, 1 / slices);
        const pushVelocity = Vector.mult(movement, Math.min(2, 12 / (distance || 1)));
        for (let i = 0; i < slices; i++) {
          Body.setPosition(cursor, Vector.add(cursor.position, movement));
          Body.setVelocity(cursor, pushVelocity);
          for (const contact of Query.collides(cursor, bodies)) {
            Sleeping.set(contact.bodyA === cursor ? contact.bodyB : contact.bodyA, false);
          }
          Engine.update(engine, step / slices);
        }
        Body.setVelocity(cursor, { x: 0, y: 0 });
        target = undefined;
      } else {
        Engine.update(engine, step);
      }
      accumulator -= step;
    }
    draw();
    frame = target || bodies.some(body => !body.isSleeping) ? requestAnimationFrame(animate) : 0;
  }

  function startAnimation() {
    if (!frame) {
      previousTime = performance.now();
      accumulator = 0;
      frame = requestAnimationFrame(animate);
    }
  }

  function removeCursor() {
    if (cursor) Composite.remove(engine.world, cursor);
    cursor = undefined;
    target = undefined;
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = renderer.domElement;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    const oldWidth = camera.right * 2;
    const oldHeight = camera.top * 2;
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
    const radius = Math.max(width, height) * .65;
    Object.assign(light.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius });
    light.shadow.camera.updateProjectionMatrix();
    ground.scale.set(width, height, 1);
    const scale = Math.min(width / referenceSize.width, height / referenceSize.height);
    removeCursor();
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    const mobile = width < 768;
    const sameLayout = mobile === (oldWidth < 768);
    bodies = blocks.map((block, i) => {
      const w = block.width * scale;
      const h = block.height * scale;
      const previous = sameLayout ? bodies[i] : undefined;
      const x = previous ? previous.position.x / oldWidth : block.x;
      const y = previous ? previous.position.y / oldHeight : (mobile ? block.mobileY ?? block.y : block.y);
      const body = Bodies.rectangle(
        Math.max(w / 2, Math.min(width - w / 2, x * width)),
        Math.max(h / 2, Math.min(height - h / 2, y * height)), w, h,
        { density: .002, restitution: .02, frictionAir: .22, angle: previous?.angle ?? 0 },
      );
      meshes[i].scale.setScalar(scale);
      meshes[i].position.z = 25 * scale;
      buttons[i].style.width = `${w}px`;
      buttons[i].style.height = `${h}px`;
      Sleeping.set(body, true);
      return body;
    });
    const wall = { isStatic: true, restitution: .02 };
    Composite.add(engine.world, [...bodies,
      Bodies.rectangle(-50, height / 2, 100, height + 200, wall),
      Bodies.rectangle(width + 50, height / 2, 100, height + 200, wall),
      Bodies.rectangle(width / 2, -50, width, 100, wall),
      Bodies.rectangle(width / 2, height + 50, width, 100, wall),
    ]);
    draw();
  }

  function point(event: PointerEvent) {
    const rect = renderer.domElement.getBoundingClientRect();
    return { x: Math.max(0, Math.min(rect.width, event.clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, event.clientY - rect.top)) };
  }

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  function trackPointer(event: PointerEvent) {
    if (!event.isPrimary) return;
    const position = point(event);
    if (!cursor) {
      const slot = event.pointerType === "mouse" && hero?.querySelector("[data-cursor-slot]");
      const radius = slot ? slot.getBoundingClientRect().width * .47 : 10;
      cursor = Bodies.circle(position.x, position.y, radius, { isStatic: true, friction: .16 });
      Composite.add(engine.world, cursor);
    }
    target = position;
    startAnimation();
  }

  hero.addEventListener("focusin", removeCursor, options);
  document.addEventListener("visibilitychange", removeCursor, options);
  hero.addEventListener("pointermove", trackPointer, options);
  hero.addEventListener("pointerdown", trackPointer, options);
  hero.addEventListener("pointerleave", removeCursor, options);
  hero.addEventListener("pointercancel", removeCursor, options);
  hero.addEventListener("pointerup", event => {
    if (event.pointerType !== "mouse") removeCursor();
  }, options);
  window.addEventListener("blur", removeCursor, options);
  buttons.forEach((button, i) => {
    button.addEventListener("keydown", event => {
      const directions: Record<string, [number, number]> = {
        ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
      };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      Sleeping.set(bodies[i], false);
      startAnimation();
      Body.setVelocity(bodies[i], { x: direction[0] * 9, y: direction[1] * 9 });
    }, options);
  });

  resize();

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener("webglcontextlost", conceal, options);
  canvas.addEventListener("webglcontextrestored", draw, options);
  return () => {
    listeners.abort();
    conceal();
    observer.disconnect();
    cancelAnimationFrame(frame);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    for (const mesh of [...meshes, ground]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    light.shadow.dispose();
    renderer.dispose();
  };
}
