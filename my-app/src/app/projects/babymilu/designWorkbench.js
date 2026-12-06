import {
  ACESFilmicToneMapping, AmbientLight, Box3, DirectionalLight, Group, MathUtils,
  OrthographicCamera, PMREMGenerator, Raycaster, Scene, Spherical, Vector2, Vector3, WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function disposeModel(model) {
  const materials = new Set();
  model.traverse(object => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    for (const material of [].concat(object.material)) materials.add(material);
  });
  materials.forEach(material => material.dispose());
}

export function createWorkbench(canvas, studies, labels, onFocus) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  const scene = new Scene();
  const room = new RoomEnvironment();
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.45;
  room.dispose();
  generator.dispose();
  scene.add(new AmbientLight(0xffffff, 0.18));
  const light = new DirectionalLight(0xffffff, 2);
  light.position.set(-3, 5, 4);
  scene.add(light);
  const camera = new OrthographicCamera(-2, 2, 2, -2, 0.02, 50);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  // Leave wheel and vertical touch gestures to the story's own navigation.
  controls.enableZoom = false;
  canvas.style.touchAction = "pan-y";
  const models = new Map();
  const targets = new Map();
  const roots = [];
  const projected = new Vector3();
  let focused = null;
  let disposed = false;
  let queuedFrame = 0;

  function draw() {
    queuedFrame = 0;
    if (disposed) return;
    renderer.render(scene, camera);
    for (const [id, center] of targets) {
      const label = labels.get(id);
      if (!label) continue;
      projected.copy(center);
      projected.y -= 0.56;
      projected.project(camera);
      const outside = Math.abs(projected.x) > 0.98 || Math.abs(projected.y) > 0.97 || Math.abs(projected.z) > 1;
      label.style.visibility = outside || (focused !== null && focused !== id) ? "hidden" : "visible";
      label.style.left = `${(projected.x + 1) * 50}%`;
      label.style.top = `${(1 - projected.y) * 50}%`;
    }
  }
  function schedule() {
    if (!disposed && !queuedFrame) queuedFrame = requestAnimationFrame(draw);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    // Frame both rows on narrow phones and on wide laptop stages.
    const aspect = width / height;
    const heightUnits = Math.max(3.1, 4.55 / aspect);
    camera.top = heightUnits / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  }
  /** @param {string | null} [id] */
  function focus(id = null) {
    focused = id;
    const target = targets.get(id) || new Vector3();
    controls.target.copy(target);
    camera.position.copy(target).add(new Vector3(0, 0.55, 6));
    camera.zoom = id ? 2.0 : 1;
    camera.updateProjectionMatrix();
    controls.update();
    onFocus(id);
    schedule();
  }
  function zoom(multiplier) {
    camera.zoom = MathUtils.clamp(camera.zoom * multiplier, 0.55, 4.5);
    camera.updateProjectionMatrix();
    schedule();
  }
  function rotate(horizontal, vertical) {
    const orbit = new Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    orbit.theta += horizontal;
    orbit.phi = MathUtils.clamp(orbit.phi + vertical, 0.08, Math.PI - 0.08);
    camera.position.setFromSpherical(orbit).add(controls.target);
    controls.update();
  }

  const ray = new Raycaster();
  const start = new Vector2();
  function pointerDown(event) { start.set(event.clientX, event.clientY); }
  function pointerUp(event) {
    if (event.button !== 0 || start.distanceTo(new Vector2(event.clientX, event.clientY)) > 5) return;
    const rect = canvas.getBoundingClientRect();
    const pointer = new Vector2(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(roots, true)[0];
    if (hit) focus(hit.object.userData.study);
  }
  controls.addEventListener("change", schedule);
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointerup", pointerUp);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  focus();
  resize();

  const loader = new GLTFLoader();
  const ready = Promise.all(studies.map(async study => {
    const { scene: model } = await loader.loadAsync(`/babymilu/design-iterations/${study.id}.glb`);
    if (disposed) { disposeModel(model); return; }
    const placed = new Group();
    placed.add(model);
    model.rotation.set(MathUtils.degToRad(study.pitch), -MathUtils.degToRad(study.yaw), 0);
    const bounds = new Box3().setFromObject(placed, true);
    const extent = bounds.getSize(new Vector3());
    const scale = 1.02 / Math.max(extent.x, extent.y, extent.z);
    const center = bounds.getCenter(new Vector3());
    const position = new Vector3(...study.position);
    placed.scale.setScalar(scale);
    placed.position.copy(position).addScaledVector(center, -scale);
    model.traverse(object => { if (object.isMesh) object.userData.study = study.id; });
    models.set(study.id, model);
    targets.set(study.id, position);
    roots.push(placed);
    scene.add(placed);
    schedule();
  }));
  function dispose() {
    disposed = true;
    cancelAnimationFrame(queuedFrame);
    observer.disconnect();
    controls.removeEventListener("change", schedule);
    controls.dispose();
    canvas.removeEventListener("pointerdown", pointerDown);
    canvas.removeEventListener("pointerup", pointerUp);
    models.forEach(disposeModel);
    environment.dispose();
    renderer.dispose();
  }
  return { ready, focus, rotate, zoom, dispose };
}
