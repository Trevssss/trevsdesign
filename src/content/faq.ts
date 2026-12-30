export type FaqItem = { question: string; answer: string };

/**
 * FAQ answers use the rebuild brief in full, retaining the extra specifics
 * from the old FAQ where they do not conflict.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long will my project take?",
    answer:
      "Logos take 7–20 working days, campaign work 3–14 days, and websites 2–10 weeks depending on scope and feedback. Your proposal holds the exact schedule.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Most packages include two revision rounds. A revision refines the approved direction. New concepts or new deliverables are quoted separately.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "We normally request 50% to begin and 50% before final files or launch. Larger projects may use milestones. Work pauses if an invoice is overdue.",
  },
  {
    question: "Who owns the finished design?",
    answer:
      "After full payment, the agreed final files transfer to you for the stated use. The studio keeps unused concepts and may show completed work in our portfolio unless you agree otherwise.",
  },
  {
    question: "Are domain and hosting included?",
    answer:
      "No. Domain and hosting are bought in your name and billed at cost, plus a clear management fee when requested. Care plans are separate and cover agreed updates, backups, monitoring and support.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Deposits cover discovery and reserved time and are non-refundable once work begins. Before work starts, we discuss a fair refund. Completed work stays billable.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. International proposals can be shown in USD, with email updates and scheduled calls.",
  },
  {
    question: "Can you write the content?",
    answer:
      "Copywriting is an add-on. Supplied copy is structured and edited, not legally reviewed.",
  },
];
