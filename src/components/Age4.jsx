import { AGE4_TOOLS, AGE4_FLOW } from "../data/content.js";

export default function Age4() {
  return (
    <section className="alt" id="age4">
      <div className="wrap center">
        <span className="badge4">🐻 4세 친구도 환영해요</span>
        <h2>4세도 수학, <mark>놀이로 시작</mark>해요</h2>
        <p className="lead">
          “너무 어리지 않을까?” 걱정하지 않으셔도 돼요. 4세 수업은 문제를 푸는 시간이 아니라
          <b> 만지고, 세어 보고, 이야기 나누는 놀이 시간</b>이에요. 동화와 교구로 수학을 처음 만나요.
        </p>

        <h3 style={{ marginTop: 40 }}>4세 친구들은 이런 걸 만나요</h3>
        <div className="tools">
          {AGE4_TOOLS.map((t) => (
            <div className="tool" key={t.name}>
              <b>{t.name}</b><em>{t.topic}</em><span>{t.desc}</span>
            </div>
          ))}
        </div>
        <p className="note">수 · 도형 · 규칙 · 측정 · 자료 · 위치와 방향까지, 계산에 치우치지 않고 고르게 경험해요.</p>

        <h3 style={{ marginTop: 40 }}>수업은 이렇게 흘러가요</h3>
        <div className="tl" style={{ textAlign: "left" }}>
          {AGE4_FLOW.map((x) => (<div key={x.t}><b>{x.t}</b><span>{x.d}</span></div>))}
        </div>

        <p className="note">
          ※ 교구·주제 구성은 본사 유아 과정(플레이팩토 키즈 STEP 2, 4세) 공개 자료 기준이며, 지점 진행에 따라 달라질 수 있어요. <br />
          아이의 나이(만 나이/현재 나이)와 발달에 맞는 반은 상담에서 안내해 드려요.
        </p>
      </div>
    </section>
  );
}
