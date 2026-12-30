export const PROCESS_INTRO = {
  eyebrow: "Process / From brief to handover",
  title: "A straight line from idea to useful output.",
  lede: "We keep the process focused: enough structure to protect the work, and enough flexibility to respond to what we learn.",
  homeTitle: "Clear steps. No mystery. No needless meetings.",
  homeLede:
    "You always know what is happening, what we need from you and when the next decision is due.",
};

export const PROCESS_STEPS = [
  {
    index: "01",
    name: "Discover",
    marker: "Day 1–2",
    short: "We clarify the audience, objective, constraints and the decision this project needs to support.",
    full: "We ask about your goal, audience, offer, constraints and evidence. You receive a clear brief and a short list of decisions.",
  },
  {
    index: "02",
    name: "Define",
    marker: "Day 2–4",
    short: "We agree on scope, visual direction, deliverables and a realistic timeline.",
    full: "We agree scope, direction, timeline and success signals. The proposal names every deliverable and exclusion.",
  },
  {
    index: "03",
    name: "Design",
    marker: "Depends on project",
    short: "We build and refine the work in focused rounds with clear feedback checkpoints.",
    full: "We build the work in focused rounds. Feedback is collected in one document and resolved before the next round.",
  },
  {
    index: "04",
    name: "Deliver",
    marker: "Final milestone",
    short: "You receive organised files, handover guidance and a clear plan for launch or use.",
    full: "You receive organised files, usage guidance and final sign-off. Websites include a launch checklist.",
  },
] as const;

export const FEEDBACK_RULES = {
  eyebrow: "How feedback works",
  title: "One decision-maker. One consolidated response.",
  text: "Choose one person to approve feedback. We combine comments, ask questions and make decisions within the agreed revision rounds.",
  cardTitle: "Typical response times",
  items: [
    "Client feedback: within 3 working days",
    "Revision response: within 5 working days",
    "Urgent support: agreed separately",
    "Scope changes: quoted first, before work begins",
  ],
};
