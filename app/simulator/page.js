"use client";

import { useEffect, useRef, useState } from "react";
import { generateScenario } from "../../lib/cards";

const OPENERS = [
  "Describe to me, what do you do in this operation?",
  "Can you explain to me the process of this task and how you learned it?",
  "What is essential for this task to go well?",
  "Which part of this task takes the most effort or concentration?",
];

export default function SimulatorPage() {
  const [scenario, setScenario] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [coached, setCoached] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    setScenario(generateScenario());
  }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, busy]);

  function drawNewCards() {
    setScenario(generateScenario());
    setMessages([]);
    setCoached(false);
    setInput("");
  }

  async function streamRequest(payload, kind) {
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let msg = "Something went wrong. Please try again.";
        try {
          const data = await res.json();
          if (data?.error) msg = data.error;
        } catch {}
        setMessages((prev) => [...prev, { role: "error", content: msg }]);
        return;
      }

      setMessages((prev) => [...prev, { role: kind, content: "" }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          next[next.length - 1] = { ...last, content: last.content + chunk };
          return next;
        });
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "error", content: "Network error — could not reach the AI agent. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || busy || !scenario || coached) return;
    setInput("");
    const chatSoFar = messages.filter((m) => m.role === "user" || m.role === "assistant");
    const nextMessages = [...chatSoFar, { role: "user", content }];
    setMessages((prev) => [...prev, { role: "user", content }]);
    await streamRequest({ messages: nextMessages, scenario, mode: "roleplay" }, "assistant");
  }

  async function getCoachFeedback() {
    if (busy || coached) return;
    const chat = messages.filter((m) => m.role === "user" || m.role === "assistant");
    if (chat.length < 2) return;
    setCoached(true);
    await streamRequest({ messages: chat, scenario, mode: "coach" }, "coach");
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  const exchanges = messages.filter((m) => m.role === "user").length;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker">Role-play simulator</div>
          <h1>Practice with the AI technician</h1>
          <p>
            The cards below created a hidden scenario: a danger zone, real hazards and error traps that only the
            technician knows. Your mission as supervisor — uncover the ground truth using Humble Inquiry. Ask twice
            as much as you tell. When you&apos;re done, request coach feedback.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sim-layout">
            <aside className="scenario-panel">
              <div className="scenario-card">
                <h3>Danger zone</h3>
                <div className="zone">
                  {scenario ? `${scenario.zoneIcon} ${scenario.zone}` : "Shuffling cards…"}
                </div>
              </div>

              <div className="deck-group hazards">
                <h4>🃏 Hazard cards × 3 (hidden from you in real life)</h4>
                {scenario?.hazards.map((h) => (
                  <div key={h} className="play-card">
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="deck-group individual">
                <h4>🧠 Individual error traps × 2</h4>
                {scenario?.individual.map((h) => (
                  <div key={h} className="play-card">
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="deck-group technical">
                <h4>🔧 Technical error traps × 2</h4>
                {scenario?.technical.map((h) => (
                  <div key={h} className="play-card">
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <button className="btn btn-outline btn-sm" onClick={drawNewCards} disabled={busy}>
                🎴 Draw new cards & restart
              </button>
              <p className="footnote" style={{ marginTop: 0 }}>
                Tip: in a real card-deck session you wouldn&apos;t see these cards — they are shown here so you can
                check afterwards how much you uncovered. Try not to read them before the conversation!
              </p>
            </aside>

            <div className="chat-shell">
              <div className="chat-head">
                <div className="chat-avatar">👷</div>
                <div className="who">
                  <strong>Field technician (AI)</strong>
                  <span>
                    You are the supervisor · {exchanges} question{exchanges === 1 ? "" : "s"} asked
                  </span>
                </div>
              </div>

              <div className="chat-log" ref={logRef}>
                {messages.length === 0 && (
                  <div className="chat-empty">
                    <div className="big">👋</div>
                    <p>
                      The technician is on site, working. Open the conversation — explain that you&apos;re here to
                      learn, not to audit. Try one of the openers below, or write your own.
                    </p>
                  </div>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={`msg ${m.role}`}>
                    {m.role === "coach" && <span className="coach-tag">🎓 Coach feedback</span>}
                    {m.content || (busy && i === messages.length - 1 ? "…" : "")}
                  </div>
                ))}
                {busy && messages[messages.length - 1]?.content === "" && (
                  <div className="typing" style={{ paddingLeft: 8 }}>
                    <i /><i /><i />
                  </div>
                )}
              </div>

              {messages.length === 0 && (
                <div className="chat-actions">
                  {OPENERS.map((o) => (
                    <button key={o} className="chip" onClick={() => send(o)} disabled={busy || !scenario}>
                      {o}
                    </button>
                  ))}
                </div>
              )}

              <div className="chat-input">
                <textarea
                  placeholder={
                    coached
                      ? "Session finished — draw new cards to start another round."
                      : "Ask an open question… (Enter to send, Shift+Enter for a new line)"
                  }
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  disabled={busy || !scenario || coached}
                  rows={2}
                />
                <button className="btn btn-red" onClick={() => send()} disabled={busy || !input.trim() || coached}>
                  Send
                </button>
              </div>

              <div className="chat-actions">
                <button
                  className="btn btn-teal btn-sm"
                  onClick={getCoachFeedback}
                  disabled={busy || coached || exchanges < 1}
                >
                  🎓 End session & get coach feedback
                </button>
                {coached && (
                  <button className="btn btn-outline btn-sm" onClick={drawNewCards} disabled={busy}>
                    🎴 New scenario
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
