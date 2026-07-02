"use client";

import { useMemo, useState } from "react";
import { QUESTION_BANK, QUESTION_COUNT } from "../../lib/content";

export default function QuestionsPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("All");

  const categories = ["All", ...QUESTION_BANK.map((c) => c.category)];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QUESTION_BANK.map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (item) =>
          (activeCat === "All" || cat.category === activeCat) &&
          (q === "" || item.q.toLowerCase().includes(q))
      ),
    })).filter((cat) => cat.questions.length > 0);
  }, [query, activeCat]);

  const shown = filtered.reduce((acc, c) => acc + c.questions.length, 0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker">Question bank</div>
          <h1>The {QUESTION_COUNT} questions</h1>
          <p>
            Every question from the Schindler Humble Inquiry leaflet, organized by theme. Pick 2–3 open questions
            before your next field visit — plan and prepare.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="qb-toolbar">
            <input
              className="qb-search"
              type="search"
              placeholder={`Search across ${QUESTION_COUNT} questions…`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${activeCat === c ? "on" : ""}`}
                onClick={() => setActiveCat(c)}
              >
                {c === "All" ? "All" : c.split(" — ")[0]}
              </button>
            ))}
          </div>

          {shown === 0 && (
            <p className="section-lede" style={{ marginTop: 40 }}>
              No questions match your search. Try a different word — for example “tools”, “mistake” or “environment”.
            </p>
          )}

          {filtered.map((cat) => (
            <div key={cat.category} className="q-cat">
              <h3>
                {cat.category} <span className="count">{cat.questions.length}</span>
              </h3>
              <p className="section-lede" style={{ fontSize: 15, marginTop: 6 }}>
                {cat.blurb}
              </p>
              <div className="q-items">
                {cat.questions.map((item) => (
                  <div key={item.n} className="q-item">
                    <span className="q-num">{item.n}.</span>
                    <span>{item.q}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
