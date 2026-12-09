import { BRANCH } from "../config/branch.js";

export function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a href="#top" className="logo"><i>✦</i><span>{BRANCH.name}</span></a>
        <div className="menu">
          <a href="#why">왜 사고력수학?</a>
          <a href="#how">수업 방식</a>
          <a href="#age4">4세 수업</a>
          <a href="#road">학년별 길</a>
          <a href="#gallery">수업 모습</a>
          <a href="#faq">자주 묻는 질문</a>
          <a href="#contact">오시는 길</a>
        </div>
        <a href="#contact" className="btn btn-primary nav-cta">무료 상담</a>
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="eyebrow">4세 ~ 초등 4학년 사고력수학</span>
          <h1>수학이 <mark>놀이</mark>가 되면,<br />아이는 스스로 <mark>생각</mark>하기 시작해요</h1>
          <p>블록·카드·퍼즐을 손으로 만지며 배우는 수학.<br />정답 외우기가 아니라 <b>“왜 그럴까?”</b>를 즐기는 아이로 키워요.</p>
          <div className="cta">
            <a href="#contact" className="btn btn-primary">무료 체험·상담 신청 →</a>
            <a href="#how" className="btn btn-ghost">수업은 어떻게 해요?</a>
          </div>
          <div className="chips"><span>🧩 실물 교구 수업</span><span>📘 학교 수학 연계</span><span>👩‍🏫 교육 이수 선생님</span></div>
        </div>
        <div className="blocks" aria-hidden="true">
          <div className="blk b1">+</div><div className="blk b2">3</div><div className="blk b3">△</div><div className="blk b4">?</div><div className="blk b5">=</div>
        </div>
      </div>
    </header>
  );
}
