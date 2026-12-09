import { BRANCH } from "../config/branch.js";
import { TOP3, STATS, STEPS, ROADMAP, PROMISES, TIMELINE } from "../data/content.js";

const Ph = ({ children }) => <span className="ph">{children}</span>;

export function Top3() {
  return (
    <section className="alt">
      <div className="wrap center">
        <span className="eyebrow">이것만 기억하세요</span>
        <h2>플레이팩토의 <mark>3가지 장점</mark></h2>
        <p className="lead">수학을 잘 몰라도 괜찮아요. 핵심은 이 세 가지예요.</p>
        <div className="grid g3" style={{ textAlign: "left" }}>
          {TOP3.map((c) => (
            <div className="card" key={c.title}>
              <div className={`ic ${c.ic}`}>{c.emoji}</div><h3>{c.title}</h3><p>{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="note">※ 교구·교재 구성은 본사 공개 자료 기준이며 지점 운영에 따라 달라질 수 있어요.</p>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section id="why">
      <div className="wrap center">
        <span className="eyebrow">왜 지금일까요?</span>
        <h2>아이 한 명에게 쏟는 마음, <mark>더 커지고 있어요</mark></h2>
        <p className="lead">많은 부모님이 “어떻게 시작해야 아이가 수학을 좋아할까?”를 고민해요. 숫자로 보면 더 분명해져요.</p>
        <div className="grid g3">
          {STATS.map((s) => (
            <div className="card stat" key={s.label}><b>{s.value}</b><span>{s.label}</span><small>{s.note}</small></div>
          ))}
        </div>
        <p className="note">
          출처: 국가데이터처·교육부 <a href="https://www.korea.kr/briefing/policyBriefingView.do?newsId=156748552" target="_blank" rel="noopener noreferrer">2025 사교육비조사</a>,{" "}
          <a href="https://www.ajunews.com/view/20251226094059482" target="_blank" rel="noopener noreferrer">한국의 사회동향 2025</a>
        </p>
        <div className="card" style={{ marginTop: 28, textAlign: "left", background: "var(--blue-soft)", border: 0 }}>
          <h3>그래서 중요한 건 “얼마나 많이”가 아니라 “어떻게”예요</h3>
          <p>문제를 많이 푸는 수학은 쉽게 지칠 수 있어요. {BRANCH.name}은 <b>흥미 → 이해 → 생각 → 학교 수학</b> 순서로, 아이가 수학을 오래 좋아할 수 있는 길을 만들어요.</p>
        </div>
      </div>
    </section>
  );
}

export function How() {
  return (
    <section className="alt2" id="how">
      <div className="wrap center">
        <span className="eyebrow">수업 방식</span>
        <h2>놀이 → 생각 → 수학, <mark>3단계</mark>로 배워요</h2>
        <p className="lead">처음 오는 아이도 어렵지 않게, 자연스럽게 수학 생각을 시작해요.</p>
        <div className="grid g3 steps" style={{ textAlign: "left" }}>
          {STEPS.map((c) => (
            <div className="card step" key={c.title}>
              <div className={`ic ${c.ic}`}>{c.emoji}</div><h3>{c.title}</h3><p>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  return (
    <section id="road">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">학년별 로드맵</span>
          <h2>우리 아이는 <mark>어디서</mark> 시작할까요?</h2>
          <p className="lead">나이와 수준에 맞춰 시작해요. 정확한 반 편성은 상담에서 안내해 드려요.</p>
        </div>
        <div className="road">
          {ROADMAP.map((r) => (
            <div className="rrow" key={r.title}>
              <div className="rage" style={{ background: r.bg, whiteSpace: "pre-line" }}>{r.age}</div>
              <div className="rbody"><b>{r.title}</b><span>{r.desc}</span></div>
            </div>
          ))}
        </div>
        <p className="note center">※ 프로그램 구성은 본사 공개 자료 기준이며, 지점 개설 반은 <Ph>{BRANCH.classes}</Ph> 입니다.</p>
      </div>
    </section>
  );
}

export function BranchPromise() {
  return (
    <section className="alt">
      <div className="wrap center">
        <span className="eyebrow">우리 지점이 다른 점</span>
        <h2>{BRANCH.name}만의 <mark>약속</mark></h2>
        <p className="lead">※ 아래는 예시 문구예요. 실제 지점 이야기로 바꾸면 신뢰가 가장 커져요.</p>
        <div className="grid g2" style={{ textAlign: "left" }}>
          {PROMISES.map((c) => (
            <div className="card" key={c.title}>
              <div className={`ic ${c.ic}`}>{c.emoji}</div><h3>{c.title}</h3>
              <p>{c.desc} <Ph>{c.ph}</Ph></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section>
      <div className="wrap center">
        <span className="eyebrow">수업 하루 엿보기</span>
        <h2>수업 시간, <mark>이렇게 흘러가요</mark></h2>
        <div className="tl" style={{ textAlign: "left" }}>
          {TIMELINE.map((x) => (<div key={x.t}><b>{x.t}</b><span>{x.d}</span></div>))}
        </div>
        <p className="note">※ 수업 흐름은 예시이며 지점 운영에 맞게 수정할 수 있어요.</p>
      </div>
    </section>
  );
}
