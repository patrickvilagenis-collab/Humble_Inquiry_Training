import Link from "next/link";
import {
  SCHEIN_QUOTE,
  WHAT_IS,
  COMMUNICATION_CHANNELS,
  VISIBILITY_PYRAMID,
  PRINCIPLES,
  TIPS,
  BENEFITS,
} from "../../lib/content";

export const metadata = {
  title: "Learn Humble Inquiry — Schindler",
  description: "The method: definition, vulnerability, communication channels, operational visibility, questioning principles and practical tips.",
};

export default function LearnPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker">Learn</div>
          <h1>The method behind the questions</h1>
          <p>
            Humble Inquiry is the delicate art of getting someone to open up — asking questions you don&apos;t know
            the answers to, and building a relationship based on curiosity and interest in the other person.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-kicker">Definition</div>
          <h2>What is Humble Inquiry?</h2>
          <p className="section-lede">{WHAT_IS}</p>
          <blockquote className="hero-quote" style={{ color: "var(--ink)", marginTop: 28 }}>
            “{SCHEIN_QUOTE}”<cite style={{ color: "var(--ink-soft)" }}>— Edgar H. Schein</cite>
          </blockquote>

          <div className="grid cols-2" style={{ marginTop: 40 }}>
            <div className="card">
              <div className="card-icon">🫶</div>
              <h3>Vulnerability</h3>
              <p>
                When we show vulnerability by asking, we make it clear that we value what other people have to say.
              </p>
            </div>
            <div className="card">
              <div className="card-icon">🔍</div>
              <h3>Curiosity, story-telling, questions</h3>
              <p>
                The frontline and your team have the answers — do we pose the right questions? We tend to TELL,
                instead of ASK. Genuine curiosity about others is the bridge to connection and learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-kicker">Communication channels</div>
          <h2>We are always communicating — mostly without words</h2>
          <p className="section-lede">
            We communicate consciously and unconsciously, and non-verbal aspects determine up to 80% of communication.
          </p>
          <div className="stat-row">
            {COMMUNICATION_CHANNELS.map((c) => (
              <div key={c.label} className="stat">
                <div className="stat-value">{c.value}%</div>
                <div className="stat-label">{c.label}</div>
                <div className="stat-note">{c.note}</div>
                <div className="bar">
                  <span style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-kicker">Operational visibility</div>
          <h2>Issues stay hidden from the top</h2>
          <p className="section-lede">
            The share of operational reality that each level of the organization actually sees. Without humble
            conversations, top management sees almost nothing of what the frontline lives every day.
          </p>
          <div className="pyramid">
            {VISIBILITY_PYRAMID.map((row) => (
              <div key={row.level} className="pyramid-row">
                <div className="pyramid-bar" style={{ width: `${Math.max(row.value, 10)}%` }}>
                  {row.value}%
                </div>
                <div className="pyramid-label">{row.level}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-kicker">Questioning principles</div>
          <h2>How to ask</h2>
          <div className="grid cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="principle">
                <strong>{p.title}</strong>
                <span>{p.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-kicker">The conversation</div>
          <h2>Practical tips for a humble conversation</h2>
          <div className="tip-list">
            {TIPS.map((t, i) => (
              <div key={t.title} className="tip">
                <div className="tip-num">{i + 1}</div>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-kicker">Benefits</div>
          <h2>Why it works</h2>
          <div className="grid cols-4">
            {BENEFITS.map((b) => (
              <div key={b} className="card">
                <div className="card-icon">✅</div>
                <h3>{b.replace(/\.$/, "")}</h3>
              </div>
            ))}
          </div>
          <p className="section-lede" style={{ marginTop: 28 }}>
            To connect effectively it is essential to consider the personality profile we have in front of us.
          </p>
          <div className="hero-actions" style={{ marginTop: 28 }}>
            <Link href="/questions" className="btn btn-red">
              Browse the question bank →
            </Link>
            <Link href="/simulator" className="btn btn-outline">
              Practice in the simulator
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
