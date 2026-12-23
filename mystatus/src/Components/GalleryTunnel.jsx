import { useEffect, useRef } from "react";
import * as THREE from "three";

const IMAGES = [
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/f8b3688c-11d0-425c-0b6f-66f133322c00/w=800",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/c083d83a-f5a4-4434-989f-4eaa9bbe7500/w=800",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/12e8b0be-f114-4134-1ab7-53116bfc2800/w=800",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/b14ae2a2-1116-4a7f-0a18-1d74c4a46f00/w=800",
  "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/babdb603-8b5b-4520-58d6-240a34463c00/w=800",
];
const COLORS = ["#ff6a00", "#ab54f7", "#ea3737", "#0072e3", "#00aa3c", "#ffb200"];

export default function GalleryTunnel() {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    if (!frame || !canvas) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#000000");
    scene.fog = new THREE.Fog("#000000", 8, 14.25);
    const camera = new THREE.PerspectiveCamera(45, 1, 1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const lineMaterial = new THREE.MeshBasicMaterial({ color: "#b0b0b0", transparent: true, opacity: 0.5 });
    const tubeZ = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)), 1, 0.003, 8);
    const tubeX = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(2, 0, 0)), 1, 0.003, 8);
    const tubeY = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1.8, 0)), 1, 0.003, 8);
    const floorGeometry = new THREE.PlaneGeometry(0.5, 1);
    const wallGeometry = new THREE.PlaneGeometry(1, 0.45);
    const colorMaterials = COLORS.map((color) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    const imageMaterials = IMAGES.map((url) => {
      const material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide });
      textureLoader.load(url, (texture) => {
        texture.minFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        texture.colorSpace = THREE.SRGBColorSpace;
        material.map = texture;
        material.needsUpdate = true;
      });
      return material;
    });

    const addTube = (group, geometry, x, y) => {
      const mesh = new THREE.Mesh(geometry, lineMaterial);
      mesh.position.set(x, y, 0);
      group.add(mesh);
    };
    const slots = [];
    for (let i = 0; i < 4; i += 1) {
      const x = -1 + i * 0.5 + 0.25;
      slots.push(
        { geometry: floorGeometry, position: new THREE.Vector3(x, -0.9, -0.5), rotation: new THREE.Euler(-Math.PI / 2, 0, 0) },
        { geometry: floorGeometry, position: new THREE.Vector3(x, 0.9, -0.5), rotation: new THREE.Euler(Math.PI / 2, 0, 0) },
      );
    }
    for (let i = 0; i < 4; i += 1) {
      const y = -0.9 + i * 0.45 + 0.225;
      slots.push(
        { geometry: wallGeometry, position: new THREE.Vector3(-1, y, -0.5), rotation: new THREE.Euler(0, Math.PI / 2, 0) },
        { geometry: wallGeometry, position: new THREE.Vector3(1, y, -0.5), rotation: new THREE.Euler(0, -Math.PI / 2, 0) },
      );
    }

    let imageIndex = 0;
    let colorIndex = 0;
    let populateIndex = 0;
    const populate = (group) => {
      const useSlabs = populateIndex % 2 === 0;
      populateIndex += 1;
      group.userData.slabs.forEach((slab) => {
        slab.visible = useSlabs && Math.random() <= 0.5;
        if (!slab.visible) return;
        if (Math.random() > 0.5) {
          slab.material = colorMaterials[(5 * colorIndex) % colorMaterials.length];
          colorIndex += 1;
        } else {
          slab.material = imageMaterials[(3 * imageIndex) % imageMaterials.length];
          imageIndex += 1;
        }
      });
    };
    const createSegment = (z) => {
      const group = new THREE.Group();
      group.position.z = z;
      for (let i = 0; i <= 4; i += 1) {
        const x = -1 + i * 0.5;
        addTube(group, tubeZ, x, -0.9);
        addTube(group, tubeZ, x, 0.9);
      }
      for (let i = 1; i < 4; i += 1) {
        const y = -0.9 + i * 0.45;
        addTube(group, tubeZ, -1, y);
        addTube(group, tubeZ, 1, y);
      }
      addTube(group, tubeX, -1, -0.9);
      addTube(group, tubeX, -1, 0.9);
      addTube(group, tubeY, -1, -0.9);
      addTube(group, tubeY, 1, -0.9);
      group.userData.slabs = slots.map((slot) => {
        const mesh = new THREE.Mesh(slot.geometry, colorMaterials[0]);
        mesh.position.copy(slot.position);
        mesh.rotation.copy(slot.rotation);
        mesh.visible = false;
        group.add(mesh);
        return mesh;
      });
      populate(group);
      scene.add(group);
      return group;
    };

    const segments = Array.from({ length: 15 }, (_, index) => createSegment(-index));
    let scrollPosition = 0;
    let pressed = false;
    let animationFrame = 0;
    let alive = true;

    const resize = () => {
      const width = Math.max(1, frame.clientWidth);
      const height = Math.max(1, frame.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(frame);
    resize();

    const animate = () => {
      if (!alive) return;
      animationFrame = requestAnimationFrame(animate);
      scrollPosition += pressed ? 10 : 1;
      const targetZ = -0.05 * scrollPosition;
      camera.position.z += 0.1 * (targetZ - camera.position.z);
      segments.forEach((segment) => {
        if (segment.position.z > camera.position.z + 1) {
          const minZ = Math.min(...segments.map((item) => item.position.z));
          segment.position.z = minZ - 1;
          populate(segment);
        } else if (segment.position.z < camera.position.z - 16) {
          const maxZ = Math.max(...segments.map((item) => item.position.z));
          segment.position.z = maxZ + 1;
          populate(segment);
        }
      });
      imageMaterials.forEach((material) => {
        if (material.opacity < 1) material.opacity = Math.min(1, material.opacity + 1 / 60);
      });
      renderer.render(scene, camera);
    };
    animationFrame = requestAnimationFrame(animate);

    const press = () => { pressed = true; };
    const release = () => { pressed = false; };
    frame.addEventListener("pointerdown", press);
    frame.addEventListener("pointerleave", release);
    window.addEventListener("pointerup", release);

    return () => {
      alive = false;
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      frame.removeEventListener("pointerdown", press);
      frame.removeEventListener("pointerleave", release);
      window.removeEventListener("pointerup", release);
      floorGeometry.dispose();
      wallGeometry.dispose();
      tubeZ.dispose();
      tubeX.dispose();
      tubeY.dispose();
      lineMaterial.dispose();
      colorMaterials.forEach((material) => material.dispose());
      imageMaterials.forEach((material) => material.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={frameRef} className="gallery-tunnel">
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
