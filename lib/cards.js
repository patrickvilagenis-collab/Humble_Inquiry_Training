// The Humble Inquiry card deck — a random creation of cases for simulation.
// Structure follows the training deck: choose 3 hazard cards of one Danger Zone,
// 2 Individual error-trap cards and 2 Technical error-trap cards to build the
// scenario for an FLM <> Field worker conversation.

export const DANGER_ZONES = [
  {
    id: "machine-room",
    name: "Machine room",
    icon: "⚙️",
    hazards: [
      "Rotating traction sheave without full guarding",
      "Live 400V control cabinet open during diagnostics",
      "Hot machine surfaces after prolonged operation",
      "Brake release lever within accidental reach",
      "Oil spill near the machine bedplate",
      "Stored materials blocking the escape route",
      "Poor lighting over the controller area",
      "Noise levels masking communication",
      "Manual handling of heavy components in a tight space",
      "Unlabeled circuits feeding adjacent equipment",
    ],
  },
  {
    id: "car-top",
    name: "Car top",
    icon: "🛗",
    hazards: [
      "Working at height with limited refuge space",
      "Counterweight passing close to the working position",
      "Inspection control station with a sticky run button",
      "Moving components — ropes and pulleys within reach",
      "Unexpected car movement called from a landing",
      "Poor housekeeping — tools left on the car top",
      "Insufficient overhead clearance in short headroom",
      "Dust and debris affecting visibility",
      "Access/egress over the landing sill gap",
      "Emergency stop not verified before starting",
    ],
  },
  {
    id: "shaft-pit",
    name: "Shaft pit",
    icon: "🕳️",
    hazards: [
      "Water accumulation in the pit floor",
      "Buffer and compensation equipment restricting movement",
      "Car descending while working below",
      "Pit ladder in poor condition",
      "Limited refuge space in shallow pit",
      "Pit stop switch hard to reach from the access point",
      "Sump pump cabling across the working area",
      "Sharp edges on brackets and fixings",
      "Biological hazards — waste and rodents",
      "Lighting switch located away from the access door",
    ],
  },
  {
    id: "motor-vehicle",
    name: "Motor vehicle",
    icon: "🚐",
    hazards: [
      "Driving under time pressure between service calls",
      "Loading and unloading heavy parts at the roadside",
      "Phone notifications while driving",
      "Poorly secured load shifting during transport",
      "Reversing in a congested customer car park",
      "Long distance driving with accumulated fatigue",
      "Bad weather — reduced visibility and grip",
      "Parking in an unsafe spot to save time",
      "Route changes communicated while on the move",
      "Vehicle maintenance overdue — worn tyres",
    ],
  },
];

export const INDIVIDUAL_TRAPS = [
  "End of a long shift — accumulated fatigue",
  "Time pressure — three more calls scheduled today",
  "Overconfidence — has done this task a thousand times",
  "First time performing this specific variant of the task",
  "Distraction — personal worries at home",
  "New to the team — afraid to ask questions",
  "Complacency — nothing has ever gone wrong here",
  "Rushing to finish before the weekend",
  "Skipping steps to save time under pressure",
  "Peer pressure — the senior colleague does it faster",
  "Working alone with no one to double-check",
  "Hungry and dehydrated — skipped lunch break",
  "Frustration with repeated callbacks on the same unit",
  "Assumption — 'it has always been done this way'",
  "Multitasking — answering the phone mid-task",
  "Incomplete handover from the previous technician",
  "Language barrier with the site contact",
  "Night shift — working against the body clock",
  "Recently back from vacation — routine not yet recovered",
  "Fear of reporting a problem and looking incompetent",
];

export const TECHNICAL_TRAPS = [
  "Worn or improvised tool used instead of the specified one",
  "Lockout/tagout device missing from the van",
  "Defective PPE — harness past inspection date",
  "Outdated documentation — drawing doesn't match the installation",
  "Missing spare part — temporary fix in place",
  "Poor lighting in the work area",
  "No physical barriers available for the landing",
  "Radio/phone dead zone in the shaft",
  "Corroded fixings that don't come loose",
  "Non-standard parts fitted by a third party",
  "Software version mismatch with the service tool",
  "Faulty measuring device giving unreliable readings",
  "Special access key missing — door propped open instead",
  "Blocked access — construction materials in front of the machine room",
  "Wet or slippery surfaces in the work area",
  "Unlabeled wiring after a previous modification",
  "Missing safety signage on site",
  "Old machine variant not covered by current training",
  "Temporary scaffold sharing the hoistway",
  "Landing door lock worn — closes but doesn't always latch",
];

export function pickRandom(list, count) {
  const pool = [...list];
  const out = [];
  while (out.length < count && pool.length > 0) {
    const i = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

export function generateScenario() {
  const zone = DANGER_ZONES[Math.floor(Math.random() * DANGER_ZONES.length)];
  return {
    zone: zone.name,
    zoneIcon: zone.icon,
    hazards: pickRandom(zone.hazards, 3),
    individual: pickRandom(INDIVIDUAL_TRAPS, 2),
    technical: pickRandom(TECHNICAL_TRAPS, 2),
  };
}
