import { useRef, useState } from "react";
import "./creepy-button.css";

/* Ko'zlari kursorni kuzatadigan tugma. href berilsa havola bo'lib chiqadi. */
export default function CreepyButton({ children, className = "", href, ...props }) {
  const eyesRef = useRef(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });
  const Tag = href ? "a" : "button";
  const pupilStyle = { transform: `translate(${-50 + eye.x * 50}%, ${-50 + eye.y * 50}%)` };

  const lookAt = e => {
    const point = e.touches ? e.touches[0] : e;
    const box = eyesRef.current.getBoundingClientRect();
    const dx = point.clientX - (box.left + box.width / 2);
    const dy = point.clientY - (box.top + box.height / 2);
    const angle = Math.atan2(-dy, dx) + Math.PI / 2;
    const distance = Math.min(Math.hypot(dx, dy), 200);
    setEye({ x: (Math.sin(angle) * distance) / 150, y: (Math.cos(angle) * distance) / 100 });
  };

  return (
    <Tag
      className={`creepy-btn ${className}`}
      href={href}
      type={href ? undefined : "button"}
      onMouseMove={lookAt}
      onTouchMove={lookAt}
      onMouseLeave={() => setEye({ x: 0, y: 0 })}
      {...props}
    >
      <span className="creepy-btn__eyes" ref={eyesRef} aria-hidden="true">
        <span className="creepy-btn__eye"><span className="creepy-btn__pupil" style={pupilStyle} /></span>
        <span className="creepy-btn__eye"><span className="creepy-btn__pupil" style={pupilStyle} /></span>
      </span>
      <span className="creepy-btn__cover">{children}</span>
    </Tag>
  );
}
