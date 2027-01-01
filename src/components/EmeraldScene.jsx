import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EmeraldScene() {
  const host = useRef(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.55, 1);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x087d54, metalness: 0.72, roughness: 0.13,
      transmission: 0.08, thickness: 1.4, clearcoat: 1, clearcoatRoughness: 0.08,
      flatShading: true
    });
    const gem = new THREE.Mesh(geometry, material);
    scene.add(gem);

    const wire = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0xa5d7c3, wireframe: true, transparent: true, opacity: 0.13 }));
    wire.scale.setScalar(1.006);
    gem.add(wire);

    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const key = new THREE.PointLight(0xd9fff0, 34, 30); key.position.set(3, 3, 5); scene.add(key);
    const rim = new THREE.PointLight(0x00b879, 28, 20); rim.position.set(-4, -2, 1); scene.add(rim);
    const floorGlow = new THREE.PointLight(0x4a8b72, 8, 18); floorGlow.position.set(0, -4, 2); scene.add(floorGlow);

    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    el.addEventListener("pointermove", onMove);
    const scrollTween = gsap.to(gem.rotation, {
      y: Math.PI * 1.3, x: Math.PI * 0.45, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 }
    });

    let frame;
    const render = () => {
      gem.rotation.y += (pointer.x * 0.24 - gem.rotation.y * 0.08) * 0.012;
      gem.rotation.x += (-pointer.y * 0.2 - gem.rotation.x * 0.08) * 0.012;
      gem.position.y = Math.sin(performance.now() * 0.0007) * 0.12;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    render();

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize); observer.observe(el);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); el.removeEventListener("pointermove", onMove);
      scrollTween.scrollTrigger?.kill(); scrollTween.kill();
      geometry.dispose(); material.dispose(); renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);
  return <div className="emerald-scene" ref={host} aria-label="A rotating emerald 3D object" />;
}