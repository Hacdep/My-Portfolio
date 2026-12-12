import { useRef } from "react";
import cutout from "./assets/photo-cutout.webp";
import CreepyButton from "./CreepyButton.jsx";
import "./hero.css";

export default function Hero({ t, name, resumeUrl }) {
  const ref = useRef(null);
  const marquee = name.replace(" ", " — ") + " ";

  // Sichqoncha holati -1..1 oralig'ida CSS o'zgaruvchilariga yoziladi
  const tilt = e => {
    if (e.pointerType !== "mouse") return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    ref.current.style.setProperty("--my", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
  };
  const reset = () => {
    ref.current.style.removeProperty("--mx");
    ref.current.style.removeProperty("--my");
  };

  return (
    <header className="hero" id="top" ref={ref} onPointerMove={tilt} onPointerLeave={reset}>
      <h1 className="sr">{name} — Frontend Developer</h1>
      <div className="h-stage">
        <div className="h-floor" aria-hidden="true"><i /></div>
        <div className="h-ring" aria-hidden="true" />
        <div className="h-name d" aria-hidden="true">
          <div className="h-track"><span>{marquee}</span><span>{marquee}</span></div>
        </div>
        <div className="h-photo"><img src={cutout} alt={name} width="520" height="520" /></div>
      </div>
      <div className="h-info">
        <div className="tag"><span>Frontend Developer</span><span>◎ {t.loc}</span><span><b>● {t.avail}</b></span></div>
        <p className="sub">✦ {t.sub}</p>
      </div>
      <div className="h-actions">
        <CreepyButton className="glow" href={resumeUrl} target="_blank" rel="noopener">⬇ {t.dl}</CreepyButton>
        <a className="btn" href="#projects">{t.seeP} ↗</a>
      </div>
    </header>
  );
}
