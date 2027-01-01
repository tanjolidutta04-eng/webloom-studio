import { useRef } from "react";

export default function Magnetic({ children, className = "", strength = 0.22, ...props }) {
  const ref = useRef(null);
  const move = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };
  return <span ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset} {...props}>{children}</span>;
}