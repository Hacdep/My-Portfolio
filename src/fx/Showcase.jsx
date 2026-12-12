import { useEffect, useRef, useState } from "react";

/* Scroll bilan loyihalar eski televizor kabi glitch bilan almashadi */
export default function Showcase({ items, see }) {
  const ref = useRef(null);
  const [view, setView] = useState({ i: 0, p: 0 });
  const [closed, setClosed] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const box = ref.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setView({ p, i: Math.min(items.length - 1, Math.floor(p * items.length)) });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  const [title, text, , images, url] = items[view.i];
  const ticks = Math.floor(view.p * 3000);
  const time = `00.00.${String(Math.floor(ticks / 100)).padStart(2, "0")}.${String(ticks % 100).padStart(2, "0")}`;

  return (
    <div className="show" ref={ref} style={{ height: `${items.length * 100}svh` }}>
      <div className="screen">
        <div className="shot glitch run" key={view.i} style={{ "--img": `url(${images[0]})` }}>
          <img src={images[0]} alt={title} />
        </div>
        <ol className="cats">
          {items.map((item, i) => <li key={item[0]} className={i === view.i ? "on" : ""}>{i + 1}: {item[0]}</li>)}
        </ol>
        <span className="time" aria-hidden="true">{time}</span>
        {closed !== view.i && (
          <div className="win" key={`w${view.i}`}>
            <div className="bar-t">project_0{view.i + 1}<button aria-label="×" onClick={() => setClosed(view.i)}>×</button></div>
            <div className="win-b">
              <h3 className="d">{title}</h3>
              <p>{text}</p>
              {url && <a className="btn sm" href={url} target="_blank" rel="noopener">{see} ↗</a>}
              <i className="code" />
            </div>
          </div>
        )}
        <div className="crt" aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
