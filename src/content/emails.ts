export type FollowUpEmail = {
  step: number;
  key: "received" | "prepare" | "work" | "checkin" | "close";
  timing: string;
  dayOffset: number;
  name: string;
  subject: string;
  body: string;
};

const UNSUBSCRIBE =
  "You are receiving this because you sent an enquiry to Trevs Design. Unsubscribe: {{unsubscribe_url}}";

/**
 * Five follow-up drafts, each under 150 words.
 * Rules: sent only to people who enquired, with an unsubscribe link; stop when
 * they reply. Sending is not automatic — connect an email provider and set an
 * unsubscribe endpoint before enabling it.
 */
export const FOLLOW_UP_EMAILS: FollowUpEmail[] = [
  {
    step: 1,
    key: "received",
    timing: "At once",
    dayOffset: 0,
    name: "Received",
    subject: "We have your enquiry, {{first_name}}",
    body: `Hi {{first_name}},

Thank you for sending your project details to Trevs Design. I have your enquiry and will reply with scope, fit and timing within one working day.

If your deadline is urgent, message me on WhatsApp at 0814 443 8584 with your name and project type.

I read every enquiry myself. No automated sales sequence, just a clear next step.

Trevor Orji
Trevs Design
orjiuchechitrevor@gmail.com

${UNSUBSCRIBE}`,
  },
  {
    step: 2,
    key: "prepare",
    timing: "Day 1",
    dayOffset: 1,
    name: "What to prepare",
    subject: "What to have ready for our first conversation",
    body: `Hi {{first_name}},

While I review your enquiry, a few things will help us move faster when we talk:

- The goal: what should change once this project is live?
- Your audience: who needs to understand or act?
- Your offer: what exactly are you selling or inviting people to do?
- Timing: any fixed date, launch or event.
- Examples: links or screenshots of work you like, and work you do not.
- Existing assets: logo files, photos, copy or brand notes you already have.

Nothing needs to be polished. A rough list is enough. Reply to this email if you want to add anything to your brief.

Trevor Orji
Trevs Design

${UNSUBSCRIBE}`,
  },
  {
    step: 3,
    key: "work",
    timing: "Day 3",
    dayOffset: 3,
    name: "Relevant work",
    subject: "Work that may be close to your project",
    body: `Hi {{first_name}},

While you wait for my reply, here is a small selection of the studio's work:

{{relevant_work}}

Each piece explains the design problem and the response, not just the final picture. The studio concepts are labelled as concepts; they are not presented as client results.

You can browse everything at https://trevsdesign.vercel.app/work.

If a project like this is on your mind, reply with the outcome you need most and I will tell you honestly whether we are the right fit.

Trevor Orji
Trevs Design

${UNSUBSCRIBE}`,
  },
  {
    step: 4,
    key: "checkin",
    timing: "Day 7",
    dayOffset: 7,
    name: "Question check-in",
    subject: "Any questions before you decide?",
    body: `Hi {{first_name}},

I wanted to check in once on your enquiry. Is there anything unclear about scope, timing, budget or how we would work together?

You can reply with one line, even if the answer is “not yet”. If you would prefer a focused conversation first, the studio offers a paid 30-minute creative call for ₦15,000. It covers your goal, your clearest priority, what to do before a full project and a practical next step.

If you have already decided to move ahead, reply with your preferred start date and I will send the next steps.

Trevor Orji
Trevs Design

${UNSUBSCRIBE}`,
  },
  {
    step: 5,
    key: "close",
    timing: "Day 14",
    dayOffset: 14,
    name: "Close politely",
    subject: "Closing your enquiry for now",
    body: `Hi {{first_name}},

I have not heard back, so I am closing your enquiry for now. Nothing is lost and there is no pressure.

If the project is still coming up, reply “still planning” and I will reopen it. If your plans have changed, that is completely fine too. You can send a new enquiry whenever the time is right.

Thanks for considering Trevs Design for your work.

Trevor Orji
Trevs Design
orjiuchechitrevor@gmail.com

${UNSUBSCRIBE}`,
  },
];

/** Rough word count used in admin to confirm each draft is under 150 words. */
export function countWords(text: string): number {
  return text
    .replace(/\{\{[^}]+\}\}/g, "placeholder")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
}
