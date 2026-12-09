import { useEffect, useRef, useState } from "react";
import { BRANCH } from "../config/branch.js";
import { FAQ } from "../data/content.js";

const reduceMotion = () =>
  typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// 부드럽게 열리고 닫히는 FAQ 항목
function FaqItem({ f, index }) {
  const ref = useRef(null);
  const anim = useRef(null);
  const keys = [].concat(f.key || []);

  const toggle = (e) => {
    e.preventDefault();
    const d = ref.current;
    if (anim.current) anim.current.cancel();
    const opening = !d.open;
    const startH = d.offsetHeight;
    d.classList.toggle("on", opening);
    d.open = opening; // 목표 상태의 높이를 측정
    const endH = d.offsetHeight;
    if (reduceMotion()) return;
    if (!opening) d.open = true; // 닫는 동안은 내용 유지
    const a = d.animate({ height: [`${startH}px`, `${endH}px`] }, { duration: 320, easing: "ease" });
    anim.current = a;
    a.onfinish = a.oncancel = () => {
      if (!opening) d.open = false;
      anim.current = null;
    };
  };

  return (
    <details ref={ref} style={{ "--i": index }}>
      <summary onClick={toggle}>{f.q}</summary>
      <p>
        {keys.map((k, i) => (
          <span key={k}>{i > 0 && " / "}<span className="ph">{BRANCH[k]}</span></span>
        ))}
        {keys.length > 0 && " "}{f.a}
      </p>
    </details>
  );
}

export default function Faq() {
  const box = useRef(null);
  const [shown, setShown] = useState(false);

  // 화면에 들어오면 항목이 순서대로 등장
  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) { setShown(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="alt2" id="faq">
      <div className="wrap">
        <div className="center"><span className="eyebrow">자주 묻는 질문</span><h2>궁금한 점, <mark>미리 답해 드려요</mark></h2></div>
        <div ref={box} className={`faq pre${shown ? " in" : ""}`}>
          {FAQ.map((f, i) => <FaqItem key={f.q} f={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
