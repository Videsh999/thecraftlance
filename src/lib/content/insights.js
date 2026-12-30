export const INSIGHTS = [
  {
    slug: "plan-a-business-website",
    title: "How to plan a business website before design starts",
    description:
      "A practical way to plan a business website: audience, offer, page structure and the action visitors should take.",
    summary:
      "Plan a business website by deciding who it is for, what they need to understand, which pages they need, and what they should do next.",
    relatedServices: ["website-design-development", "ui-ux-design", "brand-identity-digital-presence"],
    sections: [
      {
        h: "Why plan before design?",
        p: "A website is easier to design when the business already knows who the pages are for and what those visitors should do. Without that, layouts get decorated before the content and navigation are clear.",
      },
      {
        h: "What should you decide first?",
        p: "Write down the audience, the offer in plain language, and the main action: get in touch, request a quote, or understand a service. Those three decisions shape the homepage and the contact path.",
      },
      {
        h: "How many pages do you need?",
        p: "Start with the pages a visitor actually needs: home, services, about, contact, and any legal pages. Add more only when a real question cannot be answered on those pages.",
      },
      {
        h: "What makes navigation clear?",
        p: "Use the words customers already use. Link services from the homepage, and keep contact easy to find on every page. Clear labels beat clever labels.",
      },
      {
        h: "Where does The Craft Lance fit?",
        p: "The Craft Lance designs and builds responsive websites with clear content and navigation. If you are starting fresh or replacing an outdated site, begin with what you want visitors to do when they arrive.",
      },
    ],
  },
  {
    slug: "custom-web-app-or-off-the-shelf",
    title: "When is a custom web application a better fit than off-the-shelf software?",
    description:
      "How to tell when spreadsheets and generic tools are getting in the way, and when a custom web application is worth discussing.",
    summary:
      "A custom web application is worth discussing when the business is bending around tools that do not fit, and one shared place to work would remove repeated friction.",
    relatedServices: ["custom-web-applications", "business-process-automation", "ui-ux-design"],
    sections: [
      {
        h: "What problem does a custom application solve?",
        p: "Off-the-shelf software is useful until the team spends the day copying details between tools. A custom web application can give people one place to work, designed around the workflow rather than a generic template.",
      },
      {
        h: "Which signs suggest a custom tool?",
        p: "Look for repeated retyping, conflicting spreadsheets, and customer requests that staff have to reconstruct from email. Those are workflow problems, not just design problems.",
      },
      {
        h: "When is off-the-shelf still the better choice?",
        p: "If an existing product already matches the work, keep it. Custom software is for the process that keeps causing friction, not for replacing every tool at once.",
      },
      {
        h: "What should you prepare before a conversation?",
        p: "Describe who uses the current process, which steps are repeated, and what information must stay accurate. That is enough to discuss what a tailored application could look like.",
      },
      {
        h: "How does The Craft Lance approach this?",
        p: "The Craft Lance builds browser-based applications such as client portals, dashboards and internal tools, designed around workflows and the people who use them.",
      },
    ],
  },
  {
    slug: "first-ai-task-for-a-business",
    title: "How to choose a first AI task for a business",
    description:
      "A grounded way to pick a first AI task: start with a specific job, the information it needs, and where a person should review the output.",
    summary:
      "Choose a first AI task that is specific, uses information the business already has, and keeps a person in review for decisions that need judgement.",
    relatedServices: ["ai-powered-business-solutions", "ai-tools-integrations", "business-process-automation"],
    sections: [
      {
        h: "Why start with one task?",
        p: "AI is easier to judge when it is attached to a real job, such as sorting incoming enquiries or finding answers across company documents. A vague goal to 'use AI' does not tell anyone what success looks like.",
      },
      {
        h: "What makes a task a good first candidate?",
        p: "The task should be repeated often, use information the team can already point to, and produce an output a person can check. First drafts, sorting and retrieval are easier to review than unsupervised decisions.",
      },
      {
        h: "Where should human review sit?",
        p: "Put a person on the decisions that affect customers, money or records. AI can prepare or sort; people should still confirm the cases that need judgement.",
      },
      {
        h: "Should you replace existing software first?",
        p: "Not necessarily. If the current tools already hold the information, integrating a suitable AI tool may be enough. Replacement is a separate decision.",
      },
      {
        h: "How does The Craft Lance approach AI work?",
        p: "The Craft Lance builds AI-powered solutions around specific business tasks, with people reviewing the decisions that need human judgement.",
      },
    ],
  },
  {
    slug: "sequence-digital-transformation",
    title: "How to sequence digital transformation without changing everything at once",
    description:
      "A practical way to review current tools and processes, then put improvements in a clear order.",
    summary:
      "Sequence digital transformation by reviewing how the business works today, finding where time or information is lost, and putting the most useful changes first.",
    relatedServices: ["digital-transformation-consulting", "business-process-automation", "custom-web-applications"],
    sections: [
      {
        h: "Why sequence the work?",
        p: "Changing every tool at once makes it hard to see what helped. A sequence starts with the current website, tools and everyday processes, then orders improvements by usefulness.",
      },
      {
        h: "What should a review look at?",
        p: "Look at where people lose time, where information gets lost, and where customers have to repeat themselves. Those points usually matter more than a new tool for its own sake.",
      },
      {
        h: "What belongs in a first step?",
        p: "A first step should be small enough to finish and useful enough to notice. That might be a clearer website path, a single automated handoff, or a shared place for one recurring task.",
      },
      {
        h: "How do later steps get chosen?",
        p: "After the first change, review what still causes friction. The next step should follow from that, not from a fixed list of technologies.",
      },
      {
        h: "How does The Craft Lance approach consulting?",
        p: "The Craft Lance reviews current digital tools and processes, identifies opportunities, and plans a practical sequence of improvements.",
      },
    ],
  },
];

export function getInsight(slug) {
  return INSIGHTS.find((item) => item.slug === slug);
}
