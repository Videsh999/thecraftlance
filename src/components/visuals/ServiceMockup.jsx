function Chrome({ title, children }) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-[#D5E0F5] bg-white shadow-[0_24px_60px_rgba(0,25,87,0.10)]">
      <div className="flex items-center gap-2 border-b border-[#D5E0F5] bg-[#EDF2FF] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-full bg-white px-3 py-1 text-[11px] text-[#47556E] border border-[#D5E0F5]">
          {title}
        </span>
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </div>
  );
}

function WebsiteMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / studio-site">
      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl bg-gradient-to-br from-[#003DDA] to-[#001957] p-5">
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#EDF2FF] mb-3">Homepage concept</p>
          <p className="text-2xl font-medium leading-tight mb-3 text-white">Clear offer. Clear next step.</p>
          <p className="text-sm text-white mb-5">A responsive layout with navigation, service summary and a contact path.</p>
          <div className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold text-black">Get in touch</div>
        </div>
        <div className="space-y-3">
          {["Services", "About", "Contact"].map((item) => (
            <div key={item} className="rounded-xl border border-[#D5E0F5] bg-[#F6F8FC] px-4 py-3 text-sm text-[#001957]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function DashboardMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / operations">
      <div className="grid gap-3 md:grid-cols-3 mb-4">
        {["Open requests", "In review", "Ready"].map((label, i) => (
          <div key={label} className="rounded-xl border border-[#D5E0F5] bg-[#F6F8FC] p-4">
            <p className="text-[11px] text-[#47556E]">{label}</p>
            <p className="text-2xl font-medium mt-1">{[12, 4, 7][i]}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-[#D5E0F5] overflow-hidden">
        {["Portal access", "Document review", "Status update"].map((row) => (
          <div key={row} className="flex items-center justify-between border-b border-white/5 px-4 py-3 text-sm last:border-0">
            <span>{row}</span>
            <span className="text-[#003DDA]">Concept row</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function CanvasMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / design-canvas">
      <div className="grid gap-4 md:grid-cols-[140px_1fr]">
        <div className="space-y-2">
          {["Research", "Wireframe", "Prototype", "UI"].map((item, i) => (
            <div key={item} className={`rounded-lg px-3 py-2 text-xs ${i === 2 ? "bg-[#003DDA]" : "bg-[#F6F8FC] text-[#47556E]"}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-dashed border-[#003DDA]/30 bg-[#EDF2FF] p-4">
          <div className="mb-3 h-8 rounded-lg bg-white/10" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 rounded-xl bg-[#F6F8FC]" />
            <div className="h-24 rounded-xl bg-[#003DDA]/40" />
            <div className="col-span-2 h-16 rounded-xl bg-[#F6F8FC]" />
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function AiPanelMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / enquiry-assist">
      <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-[#D5E0F5] bg-[#F6F8FC] p-4">
          <p className="text-xs text-[#003DDA] mb-3">Incoming enquiry</p>
          <p className="text-sm text-[#001957] leading-relaxed">“We need a clearer website and a simpler way to track requests.”</p>
        </div>
        <div className="rounded-2xl border border-[#001957] bg-[#001957] p-4 text-white">
          <p className="text-xs text-[#9DB6FF] mb-3">Suggested sort · human review required</p>
          <p className="text-sm mb-2">Topic: website and internal tracking</p>
          <p className="text-sm text-white/90">A person confirms the category before any reply is sent.</p>
        </div>
      </div>
    </Chrome>
  );
}

function AutomationMock() {
  const steps = ["Form received", "Record created", "Owner notified", "Follow-up queued"];
  return (
    <Chrome title="concept.thecraftlance.studio / automation-flow">
      <div className="grid gap-3 md:grid-cols-4">
        {steps.map((step, i) => (
          <div key={step} className="relative rounded-2xl border border-[#D5E0F5] bg-[#F6F8FC] p-4">
            <p className="text-[10px] text-[#003DDA] mb-2">0{i + 1}</p>
            <p className="text-sm">{step}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-[#47556E]">Concept flow: a new enquiry is recorded and assigned without retyping the same details.</p>
    </Chrome>
  );
}

function IntegrationMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / integration-map">
      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        {["Website", "AI tool", "Inbox"].map((item) => (
          <div key={item} className="rounded-2xl border border-[#D5E0F5] bg-[#F6F8FC] py-6">{item}</div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-[#003DDA]/20 bg-[#EDF2FF] px-4 py-3 text-sm text-[#001957]">
        Access rule: only the fields the tool needs, with a person checking the output.
      </div>
    </Chrome>
  );
}

function AnalyticsMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / marketing-review">
      <div className="flex items-end gap-2 h-36 mb-4">
        {[40, 62, 48, 78, 70, 88, 64].map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#001957] to-[#9DB6FF]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-xl bg-[#F6F8FC] p-3">Search visits</div>
        <div className="rounded-xl bg-[#F6F8FC] p-3">Content views</div>
        <div className="rounded-xl bg-[#F6F8FC] p-3">Enquiries</div>
      </div>
      <p className="mt-3 text-xs text-[#47556E]">Concept chart for reviewing activity. Not live campaign results.</p>
    </Chrome>
  );
}

function SocialMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / social-planner">
      <div className="grid gap-3 md:grid-cols-3">
        {["Offer post", "Question post", "Service post"].map((item) => (
          <div key={item} className="rounded-2xl border border-[#D5E0F5] overflow-hidden">
            <div className="h-24 bg-gradient-to-br from-[#003DDA] to-[#001957]" />
            <div className="p-3">
              <p className="text-sm mb-1">{item}</p>
              <p className="text-xs text-[#47556E]">Caption draft for review</p>
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function BrandMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / brand-board">
      <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl bg-white p-5 flex items-center justify-center">
          <img src="/brand/logo-symbol-blue.svg" alt="" className="h-16 w-auto" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["#003DDA", "#001957", "#FFFFFF", "#EDF2FF", "#F6F8FC", "#47556E"].map((color) => (
            <div key={color} className="rounded-xl border border-[#D5E0F5] p-3">
              <div className="h-10 rounded-lg mb-2" style={{ background: color }} />
              <p className="text-[10px] text-[#47556E]">{color}</p>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function RoadmapMock() {
  return (
    <Chrome title="concept.thecraftlance.studio / roadmap">
      <div className="space-y-3">
        {[
          ["Now", "Clarify the website contact path"],
          ["Next", "Connect the enquiry form to the tracking list"],
          ["Later", "Review whether a custom internal tool is needed"],
        ].map(([when, item]) => (
          <div key={when} className="flex gap-4 rounded-xl border border-[#D5E0F5] bg-[#F6F8FC] px-4 py-3">
            <span className="text-[#003DDA] text-xs tracking-[0.2em] uppercase w-14">{when}</span>
            <span className="text-sm">{item}</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

const MOCKS = {
  "website-design-development": WebsiteMock,
  "custom-web-applications": DashboardMock,
  "ui-ux-design": CanvasMock,
  "ai-powered-business-solutions": AiPanelMock,
  "business-process-automation": AutomationMock,
  "ai-tools-integrations": IntegrationMock,
  "digital-marketing": AnalyticsMock,
  "social-media-management": SocialMock,
  "brand-identity-digital-presence": BrandMock,
  "digital-transformation-consulting": RoadmapMock,
};

export default function ServiceMockup({ slug, compact = false }) {
  const Mock = MOCKS[slug] || WebsiteMock;
  return (
    <figure className={compact ? "pointer-events-none" : ""}>
      <div className={compact ? "origin-top scale-[0.92]" : ""}>
        <Mock />
      </div>
      <figcaption className="mt-3 text-[11px] tracking-[0.22em] uppercase text-[#003DDA]">
        Concept — not a client project
      </figcaption>
    </figure>
  );
}
