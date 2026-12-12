import { useEffect, useRef } from "react";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* To'lqinlanadigan setka: faqat ko'rinib turganda chiziladi */
export function WaveGrid() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let frame = 0, w = 0, h = 0;
    const draw = now => {
      const t = now / 1400, gap = 46;
      const wave = (x, y) => [x + Math.sin(y / 70 + t) * 9, y + Math.cos(x / 90 + t * 1.2) * 9];
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (let y = 0; y <= h + gap; y += gap) for (let x = 0; x <= w; x += 16) ctx[x ? "lineTo" : "moveTo"](...wave(x, y));
      for (let x = 0; x <= w + gap; x += gap) for (let y = 0; y <= h; y += 16) ctx[y ? "lineTo" : "moveTo"](...wave(x, y));
      ctx.stroke();
      if (!still()) frame = requestAnimationFrame(draw);
    };
    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.strokeStyle = "#5b7bff33";
    };
    const resize = new ResizeObserver(() => { size(); cancelAnimationFrame(frame); if (seen) frame = requestAnimationFrame(draw); });
    let seen = false;
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (seen) frame = requestAnimationFrame(draw);
    });
    resize.observe(canvas);
    watch.observe(canvas);
    return () => { resize.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return <canvas className="grid" ref={ref} aria-hidden="true" />;
}

/* Suzib yuradigan 3D kubiklar */
export function Cube({ label, className }) {
  return (
    <div className={`cube ${className}`} aria-hidden="true">
      <div>{[0, 1, 2, 3, 4, 5].map(face => <span key={face}>{label}</span>)}</div>
    </div>
  );
}

/* .fx-pop elementlari ekranga kirganda "oyna" kabi ochiladi */
export function useReveal() {
  useEffect(() => {
    const watch = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      watch.unobserve(entry.target);
    }), { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".fx-pop").forEach(el => watch.observe(el));
    return () => watch.disconnect();
  }, []);
}
