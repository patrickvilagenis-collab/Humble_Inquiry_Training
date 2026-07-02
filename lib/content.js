// Content extracted from the Schindler "Humble Inquiry" leaflet
// (Schindler Operational Safety & Quality, ref. J 46202050_00)
// and the Humble Inquiry training deck.

export const SCHEIN_QUOTE =
  "Humble inquiry is the fine art of drawing someone out, of asking questions to which you do not know the answer, of building a relationship based on curiosity and interest in the other person.";

export const WHAT_IS =
  "Humble Inquiry, a concept introduced by organizational psychologist Edgar H. Schein, refers to asking questions with genuine curiosity and openness, demonstrating a willingness to learn from others. It involves setting aside assumptions and preconceptions and approaching conversations with a humble and respectful attitude. Main advantages are trust building, fostering collaboration, learning from others, and promoting inclusivity.";

export const COMMUNICATION_CHANNELS = [
  { label: "Body language", value: 55, note: "Posture, gestures and eye contact carry most of the message." },
  { label: "Tone of voice", value: 38, note: "How you say it often matters more than what you say." },
  { label: "Words", value: 7, note: "The words themselves are only a small part of communication." },
];

export const VISIBILITY_PYRAMID = [
  { level: "Frontline workers", value: 100 },
  { level: "Direct managers", value: 74 },
  { level: "Operational managers", value: 9 },
  { level: "Top management", value: 4 },
];

export const PRINCIPLES = [
  {
    title: "Use open-ended questions",
    detail: "This prevents the employee from going into a defensive mode.",
  },
  {
    title: "Choose neutral language",
    detail: "Essential to prevent unintended bias or the perception of blame.",
  },
  {
    title: "Encourage insight and context",
    detail:
      "Help the technician explore their own thought process so you can understand their contextual rationality.",
  },
  {
    title: "Clarify without pressure",
    detail: "A humble conversation is a dialogue, not an interrogation. Pressure kills the flow of information.",
  },
  {
    title: "Focus on processes, not individuals",
    detail: "We want to know how the system set the person up for failure.",
  },
  {
    title: "Avoid assumptions",
    detail: "Do not enter the conversation with a preconceived story of what happened.",
  },
];

export const TIPS = [
  {
    title: "Plan and prepare",
    detail:
      "Take a few minutes to review the people involved, the context and the task. Think about 2–3 open questions you want to ask.",
  },
  {
    title: "Explain the context",
    detail:
      "Say clearly that you're here to learn, and not to audit, control, check nor judge. Set a tone of collaboration and real curiosity from the beginning.",
  },
  {
    title: "Appreciate the role and contribution",
    detail:
      "Explain that the experts are the ones doing the work and that you want to learn from their experiences. Acknowledge the contributions and make it clear that the input is valued.",
  },
  {
    title: "Making notes — avoid it during early stages",
    detail:
      "Ask for permission. Explain that you want to capture all important insights, so they aren't forgotten.",
  },
  {
    title: "Focus on the task, not on the person",
    detail:
      "Be curious about the challenges of the task, not about the individual. Keep concentrated, maintaining a calm conversation centered on the work itself.",
  },
  {
    title: "Be fully present, stop combining",
    detail:
      "Stay focused by listening actively, speaking with intention and looking into the other's eyes. Avoid interrupting, rushing or doing other things — like checking your phone — while the other person is talking.",
  },
];

export const BENEFITS = [
  "Focuses on learning.",
  "Does not influence the response.",
  "Does not establish prejudices.",
  "Builds a relationship.",
];

export const FOUR_DS = [
  {
    d: "Dangerous",
    question: "What part of the work could go wrong or lead to injury or harm?",
  },
  {
    d: "Difficult",
    question: "Which part of this task do you find takes the most effort or concentration?",
  },
  {
    d: "Different",
    question:
      "In what ways is the task being done today different from the standard procedure or what's normally expected?",
  },
  {
    d: "Dumb",
    question: "What in this task doesn't make sense or seems illogical to you?",
  },
];

// The 63 questions of the Schindler Humble Inquiry leaflet, grouped by theme.
export const QUESTION_BANK = [
  {
    category: "Task & process understanding",
    blurb: "Open the conversation, understand how the work really happens and where it can go wrong.",
    questions: [
      { n: 1, q: "Describe to me, what do you do in this operation?" },
      { n: 2, q: "How difficult is it to carry out this task?" },
      { n: 3, q: "Under what circumstances is the process good?" },
      { n: 4, q: "Under what circumstances do difficulties arise in the process?" },
      { n: 5, q: "Where is it easy to make a mistake?" },
      { n: 6, q: "What near-miss situations have we had?" },
      { n: 7, q: "What is very predictable in the task/process?" },
      { n: 8, q: "What is very unpredictable in the task/process?" },
      { n: 9, q: "What's the worst that can happen during the process?" },
      { n: 10, q: "Do you have the right tools/means?" },
      { n: 11, q: "How far should we review the process to understand how it develops?" },
      { n: 12, q: "What keeps you safe when you're carrying out the task?" },
      { n: 13, q: "What is essential for this task to go well?" },
      { n: 14, q: "What would make you consider stopping this task? What needs to be right before you start?" },
      {
        n: 15,
        q: "What would surprise a person in the organization who does not usually perform the work, on this task?",
      },
      { n: 16, q: "What are the most dependent things, to let the people carry out their work?" },
    ],
  },
  {
    category: "Tools & resources",
    blurb: "Find out whether people are set up with what they actually need.",
    questions: [
      { n: 17, q: "Which tools would make the job easier?" },
      {
        n: 18,
        q: "Do you have the confidence to say that you don't have the tools and resources to accomplish the task?",
      },
      { n: 19, q: "What other tools would be useful? What have you seen or done on other sites?" },
      { n: 20, q: "How can I help you find a better tool or process?" },
      { n: 21, q: "Has anyone explained to you what tools and resources are available? Was it enough?" },
      { n: 22, q: "Are those the appropriate kind of tools? How accessible are they?" },
      { n: 23, q: "Have you ever had to adapt your tools to fit the job?" },
      { n: 24, q: "What do you do if you don't have the tool you need?" },
      { n: 25, q: "Do you feel comfortable using this tool?" },
      { n: 26, q: "Can this tool be difficult to use?" },
      { n: 27, q: "What tools or resources do you like to use?" },
    ],
  },
  {
    category: "Operational learning",
    blurb: "Learn from the experts: how work is really done, adapted and improved.",
    questions: [
      { n: 28, q: "Can you explain to me the process of this task and how you learned it?" },
      { n: 29, q: "What would you say to someone who is going to perform this task for the first time?" },
      { n: 30, q: "How does the way you accomplish this task affect others?" },
      { n: 31, q: "What if everyone performed this task like this?" },
      { n: 32, q: "How would others act if no one was watching?" },
      { n: 33, q: "How would you act if there were no procedure?" },
      { n: 34, q: "If you could design your own method, what would it look like?" },
      { n: 35, q: "If you were new to this job, how could you be trained on this method?" },
      { n: 36, q: "What would make it easier for you to understand the process?" },
      {
        n: 37,
        q: "How would you describe the gap between the training you received to perform the task and how it is carried out?",
      },
      { n: 38, q: "How did you overcome that gap?" },
      { n: 39, q: "Which successful solutions have you come up with?" },
      { n: 40, q: "Did you share your solutions with colleagues and supervisor?" },
      { n: 41, q: "What should a good worker do? Which skills should they have?" },
      { n: 42, q: "Which mistakes could an inexperienced worker make?" },
      { n: 43, q: "Which mistakes is an experienced worker most likely to make?" },
      {
        n: 44,
        q: "What is important when performing this task? What other goals are simultaneously important to consider? When was the last time you did this, and it went well?",
      },
      { n: 45, q: "What changes have improved the position/process?" },
    ],
  },
  {
    category: "Environment & conditions",
    blurb: "Understand the context, frustrations and conditions that shape the work.",
    questions: [
      { n: 46, q: "Have you been set up for success?" },
      { n: 47, q: "Is there anything in your environment that we could change that would help?" },
      { n: 48, q: "If you had €50,000 (for example), how would you invest it to improve the job?" },
      { n: 49, q: "What are the worst possible conditions for performing this task? When has this happened?" },
      { n: 50, q: "What frustrates you about this job?" },
      { n: 51, q: "What made you enjoy coming to work this week?" },
      {
        n: 52,
        q: "What makes your job easier? What makes your job difficult? Tell me about a situation where your job has been difficult.",
      },
      { n: 53, q: "What makes different environments unique? What works well and what doesn't?" },
      { n: 54, q: "Where are the bottlenecks?" },
      { n: 55, q: "Where will the next incident occur?" },
      { n: 56, q: "What disrupts people and processes?" },
      { n: 57, q: "What do people around here have to 'tolerate'? What have you done to make this easier?" },
      { n: 58, q: "When and where do you need to be more alert?" },
      { n: 59, q: "How has the work environment changed here and how has it impacted your work?" },
    ],
  },
  {
    category: "The 4Ds — Dangerous, Difficult, Different, Dumb",
    blurb: "Specific frames to identify error traps in daily work. 4Ds is a registered trademark of Learning Teams Inc.",
    questions: [
      { n: 60, q: "What part of the work could go wrong or lead to injury or harm? (Dangerous)" },
      { n: 61, q: "Which part of this task do you find takes the most effort or concentration? (Difficult)" },
      {
        n: 62,
        q: "In what ways is the task being done today different from the standard procedure or what's normally expected? (Different)",
      },
      { n: 63, q: "What in this task doesn't make sense or seems illogical to you? (Dumb)" },
    ],
  },
];

export const QUESTION_COUNT = QUESTION_BANK.reduce((acc, c) => acc + c.questions.length, 0);
