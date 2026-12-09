import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { GALLERY } from "../data/content.js";

// public/images/ 안의 파일명 → 배포 주소에 맞는 경로로 변환
const url = (src) => (/^(https?:)?\/\//.test(src) ? src : `${import.meta.env.BASE_URL}images/${src}`);

function Item({ item, onOpen }) {
  const [failed, setFailed] = useState(false);
  if (!item.src || failed) {
    return (
      <div className="gitem gempty" role="img" aria-label={`${item.caption} 사진 준비 중`}>
        <div>📷<br />사진 준비 중<small>{item.caption}</small></div>
      </div>
    );
  }
  return (
    <button type="button" className="gitem" onClick={() => onOpen(item)} aria-label={`${item.caption} 크게 보기`}>
      <img src={url(item.src)} alt={item.caption} loading="lazy" onError={() => setFailed(true)} />
      <span className="gcap">{item.caption}</span>
    </button>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="gallery">
      <div className="wrap center">
        <span className="eyebrow">수업 모습</span>
        <h2>우리 교실을 <mark>미리 둘러보세요</mark></h2>
        <p className="lead">옆으로 넘겨 보고, 사진을 누르면 크게 볼 수 있어요.</p>
        <Swiper
          className="gswiper"
          modules={[Navigation, Pagination, Autoplay, A11y]}
          spaceBetween={14}
          slidesPerView={1.15}
          breakpoints={{ 600: { slidesPerView: 2 }, 960: { slidesPerView: 3 } }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          rewind
        >
          {GALLERY.map((g, i) => (
            <SwiperSlide key={g.caption + i}><Item item={g} onOpen={setOpen} /></SwiperSlide>
          ))}
        </Swiper>
      </div>
      {open && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={url(open.src)} alt={open.caption} />
            <figcaption>{open.caption}</figcaption>
            <button type="button" onClick={() => setOpen(null)} aria-label="닫기">×</button>
          </figure>
        </div>
      )}
    </section>
  );
}
