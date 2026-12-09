import { Fragment, useEffect, useRef, useState } from "react";
import { BRANCH, telHref } from "../config/branch.js";
import { SPECIAL, SPECIAL_PREVIEW } from "../data/content.js";

const imgUrl = (src) => (src.startsWith("http") ? src : `${import.meta.env.BASE_URL}images/${src}`);
const isPreview = () => SPECIAL_PREVIEW || new URLSearchParams(window.location.search).has("popup");

const KEY = "pf-special-hide-date";
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

// 7월·12월에만 노출. ?popup=summer / ?popup=winter 로 미리보기 가능
function pickCourse() {
  const q = new URLSearchParams(window.location.search).get("popup");
  if (q === "summer") return SPECIAL[7];
  if (q === "winter") return SPECIAL[12];
  if (!SPECIAL_PREVIEW) {
    try {
      if (localStorage.getItem(KEY) === today()) return null; // 오늘 하루 보지 않기
    } catch {
      /* 저장소를 못 써도 팝업은 정상 노출 */
    }
  }
  // 확인용(SPECIAL_PREVIEW): 7·12월이 아니어도 겨울 특강 팝업을 보여줌
  return SPECIAL[new Date().getMonth() + 1] || (SPECIAL_PREVIEW ? SPECIAL[12] : null);
}

export default function SpecialPopup() {
  // 첫 렌더에서 바로 결정 → 페이지 로드와 동시에 팝업이 먼저 보임
  const [course, setCourse] = useState(pickCourse);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!course) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setCourse(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [course]);

  const [imgFailed, setImgFailed] = useState(false);
  if (!course) return null;

  const close = () => setCourse(null);
  const hideToday = () => {
    try {
      localStorage.setItem(KEY, today());
    } catch {
      /* ignore */
    }
    close();
  };

  return (
    <div className={`pop pop-${course.theme}`} role="dialog" aria-modal="true" aria-label={course.badge} onClick={close}>
      <div className="pop-card" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="pop-x" onClick={close} aria-label="닫기">×</button>
        <div className="pop-head">
          <div className="pop-emoji" aria-hidden="true">{course.emoji}</div>
          <span className="pop-badge">{course.badge}</span>
          <h2>{course.title}</h2>
        </div>
        {course.image && !imgFailed && (
          <img className="pop-img" src={imgUrl(course.image)} alt={course.imageAlt || course.badge} onError={() => setImgFailed(true)} />
        )}
        {course.image && imgFailed && isPreview() && (
          <div className="pop-img-ph">🖼️ 포스터 이미지 자리<small>public/images/{course.image} 파일을 넣어 주세요</small></div>
        )}
        <div className="pop-body">
          <p>{course.desc}</p>
          <ul className="pop-list">{course.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <dl className="pop-info">
            <dt>대상</dt><dd>{BRANCH.ages}</dd>
            {course.info.map(([k, v, todo]) => (
              <Fragment key={k}>
                <dt>{k}</dt><dd>{todo ? <span className="ph">{v}</span> : v}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
        <div className="pop-cta">
          {BRANCH.kakao ? (
            <a className="btn btn-kakao" href={BRANCH.kakao} target="_blank" rel="noopener noreferrer" onClick={close}>💬 특강 상담하기</a>
          ) : (
            <a className="btn btn-primary" href="#contact" onClick={close}>특강 상담하기</a>
          )}
          <a className="btn btn-ghost" href={telHref}>📞 전화</a>
        </div>
        <div className="pop-foot">
          <button type="button" onClick={hideToday}>오늘 하루 보지 않기</button>
          <button type="button" onClick={close}>닫기</button>
        </div>
      </div>
    </div>
  );
}
