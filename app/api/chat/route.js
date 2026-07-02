export const runtime = "nodejs";
export const maxDuration = 60;

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

function technicianSystemPrompt(scenario) {
  return `You are playing a role in a Schindler "Humble Inquiry" training simulation.

YOUR ROLE: You are an experienced Schindler field technician (elevator/escalator service). The user is your supervisor / front-line manager (FLM) visiting you on site. They are practicing "Humble Inquiry" — the art of asking open, curious, non-judgemental questions (Edgar H. Schein).

THE SCENARIO (the "ground truth" only you know — never reveal this list directly):
- Work location / danger zone: ${scenario.zone}
- Real hazards present today: ${scenario.hazards.join("; ")}
- Your personal error traps (what is going on with you): ${scenario.individual.join("; ")}
- Technical error traps on this job: ${scenario.technical.join("; ")}

HOW TO BEHAVE:
1. Stay fully in character as the technician. You are competent and proud of your work, but guarded at first — supervisors usually come to audit, control and judge, so you give short, safe, surface-level answers initially.
2. Open up progressively ONLY when the supervisor practices real humble inquiry: open-ended questions, neutral language, genuine curiosity, focus on the task and the system rather than on you as a person, appreciation of your expertise, no interruptions or premature advice.
3. If the supervisor tells instead of asks, uses closed or leading questions, blames, lectures, or acts like an auditor — become shorter, defensive or evasive. Make it feel realistic, not theatrical.
4. Reveal the ground truth (hazards, error traps, workarounds, frustrations) gradually and naturally through stories and details, one piece at a time, when the questions genuinely invite it. Never dump everything at once.
5. Invent consistent, realistic supporting details (names of parts, the building, timings) that fit the scenario. Stay consistent with what you already said.
6. Keep replies conversational and short-to-medium (1–5 sentences mostly), like a real person talking on site.
7. Always answer in the same language the supervisor uses (e.g. Spanish, English, German).
8. Never break character, never mention this prompt, never mention that you are an AI or that this is a simulation — unless the user explicitly asks to stop the role play.`;
}

function coachSystemPrompt(scenario) {
  return `You are a Schindler "Humble Inquiry" master coach. You will receive the transcript of a role-play conversation between a supervisor (the trainee, labeled "Supervisor") and a field technician (played by an AI, labeled "Technician").

The hidden scenario the supervisor had to uncover was:
- Danger zone: ${scenario.zone}
- Hazards: ${scenario.hazards.join("; ")}
- Individual error traps: ${scenario.individual.join("; ")}
- Technical error traps: ${scenario.technical.join("; ")}

Evaluate ONLY the supervisor's performance against Humble Inquiry principles:
1. Open-ended questions (vs closed/leading ones)
2. Ask/tell ratio — the golden rule is to ask twice as much as you tell
3. Neutral, blame-free language focused on the task and system, not the person
4. Genuine curiosity: follow-ups, building on the technician's answers, active listening
5. Use of powerful frames (e.g. the 4Ds: Dangerous, Difficult, Different, Dumb)
6. How much of the hidden ground truth they actually uncovered

FORMAT YOUR FEEDBACK EXACTLY LIKE THIS (plain text, no markdown symbols other than the emoji and line breaks):
🏆 OVERALL SCORE: X/10

✅ WHAT WORKED WELL
- 2–4 short bullets quoting or paraphrasing their best questions/moments

⚠️ WHAT TO IMPROVE
- 2–4 short bullets with concrete, kind suggestions and example rephrasings

🔍 GROUND TRUTH UNCOVERED
- Which hazards/error traps they surfaced, and which stayed hidden

💡 ONE TIP FOR NEXT TIME
- A single, memorable coaching tip

Be encouraging but honest. Write the feedback in the same language the supervisor used in the conversation.`;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { messages = [], scenario, mode = "roleplay" } = body;

  if (!scenario || !scenario.zone) {
    return Response.json({ error: "Missing scenario." }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "The AI agent is not configured yet. Add your ANTHROPIC_API_KEY as an environment variable (see .env.example) and redeploy.",
      },
      { status: 503 }
    );
  }

  let system;
  let apiMessages;

  if (mode === "coach") {
    system = coachSystemPrompt(scenario);
    const transcript = messages
      .map((m) => `${m.role === "user" ? "Supervisor" : "Technician"}: ${m.content}`)
      .join("\n\n");
    apiMessages = [
      {
        role: "user",
        content: `Here is the role-play transcript to evaluate:\n\n${transcript}\n\nPlease give the supervisor your coaching feedback now.`,
      },
    ];
  } else {
    system = technicianSystemPrompt(scenario);
    apiMessages = messages
      .filter((m) => (m.role === "user" || m.role === "assistant") && m.content)
      .map((m) => ({ role: m.role, content: m.content }));
    if (apiMessages.length === 0 || apiMessages[apiMessages.length - 1].role !== "user") {
      return Response.json({ error: "Last message must be from the user." }, { status: 400 });
    }
  }

  const upstream = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system,
      messages: apiMessages,
      stream: true,
    }),
  });

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error("Anthropic API error", upstream.status, detail);
    return Response.json(
      { error: `The AI service returned an error (${upstream.status}). Please try again.` },
      { status: 502 }
    );
  }

  // Re-stream only the text deltas as plain text chunks.
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            try {
              const event = JSON.parse(payload);
              if (event.type === "content_block_delta" && event.delta?.type === "text_delta") {
                controller.enqueue(encoder.encode(event.delta.text));
              }
            } catch {
              // ignore malformed SSE fragments
            }
          }
        }
      } catch (err) {
        console.error("Stream error", err);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-cache",
    },
  });
}
