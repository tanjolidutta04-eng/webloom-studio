import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const cursor = document.querySelector(".cursor");
    const follower = document.querySelector(".cursor-follower");
    let x = 0, y = 0, fx = 0, fy = 0;
    const move = (e) => { x = e.clientX; y = e.clientY; cursor.style.transform = `translate3d(${x}px,${y}px,0)`; };
    const tick = () => {
      fx += (x - fx) * 0.14; fy += (y - fy) * 0.14;
      follower.style.transform = `translate3d(${fx}px,${fy}px,0)`;
      requestAnimationFrame(tick);
    };
    const hover = () => follower.classList.add("is-hover");
    const leave = () => follower.classList.remove("is-hover");
    window.addEventListener("mousemove", move);
    const raf = requestAnimationFrame(tick);
    document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", hover);
      el.addEventListener("mouseleave", leave);
    });
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <><div className="cursor" /><div className="cursor-follower" /></>;
}