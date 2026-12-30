export type LegalSection = { heading: string; body: string };

export const LEGAL_LAST_UPDATED = "15 December 2026";

export const PRIVACY_POLICY = {
  title: "Privacy policy",
  eyebrow: "Legal / Privacy",
  lastUpdated: LEGAL_LAST_UPDATED,
  intro: "",
  sections: [
    {
      heading: "Information we collect",
      body: "We collect information you provide through enquiries, email and WhatsApp, including your name, contact details, project brief, budget and deadline. We may collect basic usage data if analytics is enabled.",
    },
    {
      heading: "How we use it",
      body: "We use this information to respond to enquiries, prepare proposals, deliver projects, support clients and improve our services. We do not sell personal information.",
    },
    {
      heading: "Sharing",
      body: "We use trusted service providers for email, form handling, hosting and analytics where needed. They may process data only to provide their service. We may disclose information where required by law.",
    },
    {
      heading: "Retention and security",
      body: "We retain information only as long as needed for the stated purpose or legal obligations. We use reasonable safeguards, but no internet service can guarantee complete security.",
    },
    {
      heading: "Your choices",
      body: "You may ask to access, correct or delete your information by emailing orjiuchechitrevor@gmail.com. We will respond subject to legal and contractual requirements.",
    },
    {
      heading: "Cookies and analytics",
      body: "Analytics should be enabled only after the applicable consent notice is implemented. The current site does not include a live analytics account or tracking script.",
    },
  ] as LegalSection[],
  /** Never shown publicly. Shown in /admin until a Nigerian lawyer has reviewed the policy. */
  adminWarning:
    "Template notice: This is a starting policy, not legal advice. Have a Nigerian lawyer review it before launch, especially if you collect detailed client information or analytics.",
};

export const TERMS_OF_SERVICE = {
  title: "Service terms",
  eyebrow: "Legal / Terms",
  lastUpdated: LEGAL_LAST_UPDATED,
  intro: "",
  sections: [
    {
      heading: "Scope and proposals",
      body: "Services begin only after a written proposal is accepted and the required deposit is received. The proposal defines scope, deliverables, timeline, payment and exclusions.",
    },
    {
      heading: "Payment",
      body: "Unless otherwise stated, 50% is due to reserve the project and 50% is due before final files or launch. Late invoices may pause work. Third-party fees are the client’s responsibility.",
    },
    {
      heading: "Revisions and changes",
      body: "Included revisions are limited to refinement within the approved direction. New concepts, added pages, extra assets or major changes require written approval and a revised fee.",
    },
    {
      heading: "Client content",
      body: "The client confirms they have rights to supplied text, logos, images and other materials. The client is responsible for factual, legal and regulatory accuracy.",
    },
    {
      heading: "Ownership",
      body: "Upon full payment, ownership of the agreed final deliverables transfers for the stated use. Unused concepts and our pre-existing tools remain ours. We may display completed work unless a written confidentiality agreement says otherwise.",
    },
    {
      heading: "Cancellation and refunds",
      body: "The initial deposit covers discovery and reserved capacity and is non-refundable once work begins. Completed work and time remain billable. A kill fee may apply when a project is cancelled after substantial work.",
    },
    {
      heading: "Liability",
      body: "We take reasonable care, but we do not guarantee specific sales, revenue or search rankings. Liability is limited to the fees paid for the affected service to the extent permitted by law.",
    },
  ] as LegalSection[],
  /** Never shown publicly. Shown in /admin until a Nigerian lawyer has reviewed the terms. */
  adminWarning:
    "Template notice: This is a starting template, not legal advice. Have a Nigerian lawyer review it before launch.",
};
