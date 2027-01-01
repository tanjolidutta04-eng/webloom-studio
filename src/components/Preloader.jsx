import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(false);
      return;
    }
    const tl = gsap.timeline({ delay: 0.25, onComplete: () => setVisible(false) });
    tl.fromTo(".loader-mark", { y: 24, opacity: 0, rotate: -8 }, { y: 0, opacity: 1, rotate: 0, duration: 0.7, ease: "power3.out" })
      .to(".loader-line span", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, "-=0.15")
      .to(".preloader", { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "+=0.2");
    return () => tl.kill();
  }, []);

  if (!visible) return null;
  return <div className="preloader" aria-label="Loading WebLoom">
    <div className="loader-inner">
      <div className="loader-mark">W<span>®</span></div>
      <div className="loader-word">WEBLOOM / DIGITAL STUDIO</div>
      <div className="loader-line"><span /></div>
      <div className="loader-foot"><span>INDEPENDENT CREATIVE STUDIO</span><span>EST. 2024</span></div>
    </div>
  </div>;
}