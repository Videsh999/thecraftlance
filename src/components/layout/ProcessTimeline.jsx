const STEPS = [
  { num: "01", title: "Kickoff Call & Project Discovery", desc: "Understand the business, goals and audience, then plan the work around clear objectives." },
  { num: "02", title: "Research and UX Strategy", desc: "Look at user needs and the current experience so the structure and feature set are defined before design." },
  { num: "03", title: "Wireframing & Prototyping", desc: "Turn the plan into wireframes and interactive prototypes that can be reviewed before full build." },
  { num: "04", title: "UI Design and Visual Identity", desc: "Design the interface so it reflects the brand and stays usable across the main tasks." },
  { num: "05", title: "Website Development", desc: "Build the agreed pages or application screens so they work across common devices." },
  { num: "06", title: "Testing and Quality Assurance", desc: "Check the work across browsers and devices, and fix issues before launch." },
  { num: "07", title: "Launch, Optimization, and Support", desc: "Launch the work and review performance after it is live." },
];

export default function ProcessTimeline() {
  return (
    <ol className="relative space-y-4 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-[#D5E0F5]">
      {STEPS.map((step) => (
        <li key={step.num} className="relative grid grid-cols-[40px_1fr] gap-4">
          <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#003DDA]/30 bg-white text-[11px] font-semibold text-[#003DDA]">
            {step.num}
          </span>
          <div className="rounded-2xl border border-[#D5E0F5] bg-white px-5 py-4">
            <h3 className="text-lg font-medium mb-1 text-[#001957]">{step.title}</h3>
            <p className="text-sm text-[#47556E] leading-relaxed">{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
