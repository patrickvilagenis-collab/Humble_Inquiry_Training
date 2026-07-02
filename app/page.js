import Link from "next/link";
import { SCHEIN_QUOTE, FOUR_DS, QUESTION_COUNT } from "../lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero-kicker">Schindler Operational Safety &amp; Quality</span>
          <h1>
            Humble <em>Inquiry</em>
          </h1>
          <p className="lede">
            The frontline and your team have the answers. We tend to TELL, instead of ASK — this training helps you
            flip that: learn the method, master the questions, and practice real conversations with an AI field
            technician.
          </p>
          <blockquote className="hero-quote">
            “{SCHEIN_QUOTE}”<cite>— Edgar H. Schein</cite>
          </blockquote>
          <div className="hero-actions">
            <Link href="/simulator" className="btn btn-red">
              Start a simulation →
            </Link>
            <Link href="/learn" className="btn btn-ghost">
              Learn the method
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-kicker">Your training path</div>
          <h2>Three steps from telling to asking</h2>
          <div className="grid cols-3">
            <Link href="/learn" className="card card-link">
              <div className="card-icon">📖</div>
              <h3>1 · Learn</h3>
              <p>
                Why humble inquiry works: vulnerability, communication channels, operational visibility, questioning
                principles and the six practical tips for a humble conversation.
              </p>
              <div className="card-arrow">Explore the method →</div>
            </Link>
            <Link href="/questions" className="card card-link">
              <div className="card-icon">❓</div>
              <h3>2 · Question bank</h3>
              <p>
                The {QUESTION_COUNT} questions from the Schindler Humble Inquiry leaflet, organized by theme — from
                operational learning to tools, environment and the 4Ds.
              </p>
              <div className="card-arrow">Browse the questions →</div>
            </Link>
            <Link href="/simulator" className="card card-link">
              <div className="card-icon">🤖</div>
              <h3>3 · Practice</h3>
              <p>
                Draw scenario cards, then hold a real conversation with an AI technician who knows the ground truth.
                Uncover it with humble inquiry — and get coach feedback.
              </p>
              <div className="card-arrow">Open the simulator →</div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-kicker">The power of framing</div>
          <h2>The 4Ds — find the error traps in daily work</h2>
          <p className="section-lede">
            Use these specific frames to identify error traps in daily work. Ask about what is Dangerous, Difficult,
            Different and Dumb — and listen.
          </p>
          <div className="grid cols-4">
            {FOUR_DS.map((d) => (
              <div key={d.d} className="card fourd">
                <div className="d-letter">{d.d[0]}</div>
                <h3>{d.d}</h3>
                <p>“{d.question}”</p>
              </div>
            ))}
          </div>
          <p className="footnote">4Ds is a registered trademark of Learning Teams Inc.</p>
        </div>
      </section>

      <section className="quote-band">
        <div className="container">
          <blockquote>
            Practice Humble Inquiry by asking twice as much as you tell — focusing on how the work is being done,
            rather than why rules aren&apos;t being followed.
          </blockquote>
          <cite>The golden rule of the supervisor</cite>
        </div>
      </section>
    </>
  );
}
