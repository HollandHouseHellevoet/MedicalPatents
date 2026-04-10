export type FaqCategory = 'general' | 'process' | 'fees' | 'confidentiality';

export type FaqEntry = {
  category: FaqCategory;
  question: string;
  answer: string;
};

export const categoryLabels: Record<FaqCategory, string> = {
  general: 'General',
  process: 'Process & Timeline',
  fees: 'Fees & Engagement',
  confidentiality: 'Confidentiality & NDAs',
};

export const faqs: FaqEntry[] = [
  // General
  {
    category: 'general',
    question: 'What kinds of inventions do you work on?',
    answer:
      'We focus exclusively on medical devices and medtech — surgical instruments and robotics, implantables, diagnostics, wearables and digital health, drug-delivery devices, and combination products. If your invention is a physical medical device or a software-hardware system tied to one, it is in scope for us.',
  },
  {
    category: 'general',
    question: 'Are you a law firm, or are you just a website?',
    answer:
      'MedicalPatents.com is a service of Lexigent LLC, a registered law practice. John Behles, Esq. is a registered U.S. patent attorney (USPTO) with 20+ years of experience in patent prosecution, freedom-to-operate analysis, licensing, and patent litigation support.',
  },
  {
    category: 'general',
    question: 'Can I patent a medical device I came up with on my own?',
    answer:
      'Yes — individual inventors, physician-innovators, and small engineering shops are a significant part of our practice. We work with solo inventors the same way we work with venture-backed startups: with an honest upfront assessment of what is and is not patentable, and a scoped engagement that fits the stage.',
  },
  {
    category: 'general',
    question: 'Do you only work with U.S. clients?',
    answer:
      'No. We represent U.S. and international clients before the USPTO and coordinate international filings via PCT and national-stage filings. For non-U.S. prosecution, we partner with vetted foreign associates in the jurisdictions that matter to the client.',
  },

  // Process & Timeline
  {
    category: 'process',
    question: 'How long does a medical device patent take from filing to issuance?',
    answer:
      'Typical pendency is 24-36 months under normal examination. Using Track One prioritized examination, we can compress that to 6-12 months from filing to first Office Action, with issuance often within 12-18 months total. International filings (PCT) have their own timelines — typically 30-31 months from priority before national-stage entry.',
  },
  {
    category: 'process',
    question: 'What does an initial engagement actually look like?',
    answer:
      'Step one is a free 30-minute strategy call, during which we walk through your invention and tell you honestly whether we think there is something patentable and what a realistic strategy would look like. If it makes sense to proceed, we scope a targeted prior-art search and a written patentability opinion. Only after you have reviewed that opinion do we move into drafting and filing.',
  },
  {
    category: 'process',
    question: 'Should I file a provisional or a non-provisional first?',
    answer:
      'For most medtech clients, we recommend filing a well-drafted provisional application first — but drafted to the quality of a non-provisional. The provisional establishes a priority date, lets you use "Patent Pending," and gives you 12 months to develop the invention, talk to investors, and decide on international strategy before converting to the full non-provisional application.',
  },
  {
    category: 'process',
    question: 'How fast can you file a provisional if I have an imminent disclosure?',
    answer:
      'We can turn around a quality provisional in 3-10 business days for a rush engagement when the situation calls for it (investor pitch, conference presentation, 510(k) interaction). That said, the best provisional is the one drafted without a deadline — so get in touch as early as you can.',
  },

  // Fees
  {
    category: 'fees',
    question: 'How do you bill?',
    answer:
      'Wherever possible we use flat or capped fees, especially for drafting and filing. Prosecution (responding to Office Actions) is usually billed hourly or under a capped fee per response. We will always give you a written estimate before you commit, and we will let you know immediately if a matter is tracking over budget.',
  },
  {
    category: 'fees',
    question: 'What does a medical device patent cost, ballpark?',
    answer:
      'For a single-invention U.S. patent family, budget roughly $5K-$15K for a provisional, $12K-$25K for a non-provisional, $6K-$15K for prosecution, and $1.5K-$3K for issue + first maintenance fees. International filings add meaningful cost on top. These are rough anchors — every invention is different.',
  },
  {
    category: 'fees',
    question: 'Do you take equity in lieu of fees?',
    answer:
      'In limited circumstances for very early-stage clients we can discuss a hybrid fee-plus-equity arrangement. It is not our default — most clients do better paying in cash — but we are open to the conversation when the situation fits.',
  },

  // Confidentiality
  {
    category: 'confidentiality',
    question: 'Will you sign my NDA before our first conversation?',
    answer:
      'Yes. We are happy to sign your NDA before any substantive disclosure. You can also use ours. Either way, we do not need — and will not ask for — the full technical details on the first call; we only need enough to understand whether the matter is a good fit and whether there is likely something patentable.',
  },
  {
    category: 'confidentiality',
    question: 'Is contacting you through this website confidential?',
    answer:
      'Contacting us through the website or by email does not, by itself, create an attorney-client relationship, and information sent before that relationship is formally established is not protected by attorney-client privilege in the same way post-engagement communications are. For this reason, please do not include highly sensitive technical details in an initial contact form. Use the form to tell us enough to schedule a call, and save the deeper details for after we have signed engagement paperwork (or an NDA).',
  },
  {
    category: 'confidentiality',
    question: 'What if I have already publicly disclosed my invention?',
    answer:
      "Prior public disclosure is one of the most expensive mistakes in medtech IP, but it is not always fatal. In the United States, you have a 12-month grace period from your own disclosure to file. In most foreign jurisdictions, there is no grace period at all — disclosure immediately destroys foreign rights. If you have already disclosed, get in touch immediately; the sooner we file, the more of your rights we can salvage.",
  },
];
