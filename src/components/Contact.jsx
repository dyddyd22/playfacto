import { useState } from "react";
import { BRANCH, telHref } from "../config/branch.js";

export function Contact() {
  const hasKakao = Boolean(BRANCH.kakao);
  const nameQ = encodeURIComponent(BRANCH.mapName);
  const naverUrl = BRANCH.naverMap || `https://map.naver.com/p/search/${nameQ}`;
  const kakaoUrl = `https://place.map.kakao.com/${BRANCH.kakaoPlaceId}`;
  const kakaoRoute = `https://map.kakao.com/link/to/${nameQ},${BRANCH.lat},${BRANCH.lng}`;
  // 키 없이 쓸 수 있는 임베드 지도(구글 지도 기반). 카카오/네이버 지도 임베드는 개발자 키가 필요합니다.
  const embedUrl = `https://maps.google.com/maps?q=${BRANCH.lat},${BRANCH.lng}&hl=ko&t=h&z=18&output=embed`;
  const [copied, setCopied] = useState(false);
  const copyAddr = () => {
    navigator.clipboard?.writeText(BRANCH.addr).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">상담 · 오시는 길</span>
          <h2>우리 아이와 맞는지, <mark>먼저 이야기 나눠요</mark></h2>
          <p className="lead">카카오톡이나 전화로 편하게 문의해 주세요.</p>
        </div>
        <div className="contact">
          <div className="card ask">
            <h3>상담, 이렇게 쉽게 시작해요</h3>
            <p>버튼 한 번이면 선생님과 바로 연결돼요.<br />아이 나이만 알려주셔도 충분해요.</p>
            {hasKakao ? (
              <a className="btn btn-kakao" href={BRANCH.kakao} target="_blank" rel="noopener noreferrer">💬 카카오톡으로 바로 상담</a>
            ) : (
              // 카카오 링크 미입력: src/config/branch.js 의 kakao 에 링크를 넣으면 활성화됩니다.
              <a className="btn btn-kakao ph" aria-disabled="true" onClick={(e) => e.preventDefault()}>💬 카카오톡 상담 (링크 입력 필요)</a>
            )}
            <a className="btn btn-ghost" href={telHref}>📞 전화로 상담</a>
            <small className="note" style={{ margin: 0 }}>주말 상담은 미리 상담 예약을 남겨 주세요.</small>
          </div>
          <div className="info card">
            <h3 style={{ marginBottom: 14 }}>교육원 정보</h3>
            <p><b>지점명</b><span>{BRANCH.name}</span></p>
            <p><b>전화</b><a href={telHref} style={{ textDecoration: "underline" }}>{BRANCH.tel}</a></p>
            <p><b>주소</b><span className="ph">{BRANCH.addr}</span></p>
            <p><b>운영시간</b><span className="ph">{BRANCH.hours}</span></p>
            <p><b>주말</b><span className="ph">{BRANCH.weekend}</span></p>
            <div className="mapbox">
              <b>📍 {BRANCH.mapName}</b>
              <iframe className="mapframe" title={`${BRANCH.mapName} 위치 지도`} src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <a className="btn btn-kakao" href={kakaoUrl} target="_blank" rel="noopener noreferrer">카카오맵으로 보기</a>
              <a className="btn btn-naver" href={naverUrl} target="_blank" rel="noopener noreferrer">네이버지도로 보기</a>
              <a className="btn btn-ghost" href={kakaoRoute} target="_blank" rel="noopener noreferrer">🚗 길찾기 (카카오맵)</a>
              <button type="button" className="btn btn-ghost" onClick={copyAddr}>{copied ? "✅ 주소가 복사되었어요" : "📋 주소 복사"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p><b>{BRANCH.name}</b> · 플레이팩토 공식 지정 수학교육원 <span className="ph">[확인 필요]</span></p>
        <p>© 2026 · 이 사이트는 지점 홍보용 초안입니다.</p>
      </div>
    </footer>
  );
}

export function StickyCta() {
  return (
    <div className="sticky">
      <a className="btn btn-ghost" href={telHref}>📞 전화</a>
      {BRANCH.kakao ? (
        <a className="btn btn-primary" href={BRANCH.kakao} target="_blank" rel="noopener noreferrer">💬 카카오톡 상담</a>
      ) : (
        <a className="btn btn-primary" href="#contact">무료 상담 신청</a>
      )}
    </div>
  );
}
