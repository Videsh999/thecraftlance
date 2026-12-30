"use client";

const SERVICES = [
  {
    num: "01",
    title: "Social Media Management",
    subtitle: "Engagement & Growth",
    img: "/services/social-media.jpg",
    items: [
      "Content Creation",
      "Daily Posting & Scheduling",
      "Community Engagement",
      "Growth Strategies",
      "Analytics & Performance Reports",
    ],
  },
  {
    num: "02",
    title: "Content Creation",
    subtitle: "Visual Storytelling",
    img: "/services/content-creation.jpg",
    items: [
      "Graphic Design",
      "Reels & Short-Form Video",
      "Motion Graphics",
      "Branding Assets",
      "Creative Campaign Assets",
    ],
  },
  {
    num: "03",
    title: "App Development",
    subtitle: "iOS & Android",
    img: "/services/app-development.jpg",
    items: [
      "Native iOS & Android Apps",
      "Cross-Platform Flutter/React Native",
      "App Store & Play Store Publishing",
      "Push Notification Systems",
      "Offline-First Database Design",
    ],
  },
  {
    num: "04",
    title: "Website Development",
    subtitle: "Interactive Engineering",
    img: "/services/website-development.jpg",
    items: [
      "Custom Business Websites",
      "E-commerce Frontends",
      "UI/UX Design Prototypes",
      "SEO-Optimized Speed",
      "Continuous Maintenance",
    ],
  },
  {
    num: "05",
    title: "Digital Marketing",
    subtitle: "Meta & Google Ads",
    img: "/services/digital-marketing.jpg",
    items: [
      "Paid Search & Social Ads",
      "Campaign Setup & Management",
      "Targeted Lead Generation",
      "Retargeting Campaigns",
      "Performance Optimization",
    ],
  },
  {
    num: "06",
    title: "SEO Optimization",
    subtitle: "Search Authority",
    img: "/services/seo.jpg",
    items: [
      "On-Page & Off-Page SEO",
      "Targeted Keyword Strategy",
      "Link Building Campaigns",
      "Technical Site Audits",
      "Google Ranking Growth",
    ],
  },
  {
    num: "07",
    title: "AI Agents & Automations",
    subtitle: "Intelligent Workflows",
    img: "/services/ai-automation.jpg",
    items: [
      "Autonomous Agent Workflows",
      "LLM Integrations & Fine-Tuning",
      "Retrieval-Augmented Generation (RAG)",
      "Workflow Automation Pipelines",
      "Custom AI Assistant Chatbots",
    ],
  },
];

const INDUSTRIES = [
  "Cafes & Restaurants",
  "Clothing Brands",
  "Gyms & Fitness",
  "Healthcare",
  "Ecommerce",
  "Real Estate",
  "Salons & Spas",
  "Education",
  "Startups",
  "& More",
];

const WHY_US = [
  "Creative & Strategic Approach",
  "Quality & Timely Delivery",
  "Transparent Communication",
  "Result-Driven Solutions",
  "Dedicated Support Team",
];

function ServiceCard({ svc, index }) {
  const imageRight = index % 2 === 0;

  return (
    <article
      className="sticky top-[5.75rem] overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#001957] text-white shadow-[0_24px_60px_rgba(0,25,87,0.18)] border border-[#D5E0F5]"
      style={{
        minHeight: "min(62vh, 560px)",
        zIndex: index + 1,
        marginBottom: "1.25rem",
      }}
    >
      <div className={`grid grid-cols-1 md:grid-cols-2 min-h-[min(62vh,560px)] ${imageRight ? "" : "md:[&>*:first-child]:order-2"}`}>
        <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8 md:p-10">
          <div>
            <span className="font-mono text-xs text-[#9DB6FF] uppercase tracking-widest block mb-3">
              Service {svc.num}
            </span>
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              {svc.title}
            </h3>
            <p className="text-[#9DB6FF] text-base md:text-lg mb-6">{svc.subtitle}</p>
          </div>
          <ul className="grid grid-cols-1 gap-2.5">
            {svc.items.slice(0, 4).map((item) => (
              <li key={item} className="text-sm md:text-base text-white/90 flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9DB6FF] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[220px] md:min-h-full bg-[#003DDA]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={svc.img}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001957]/35 to-transparent" />
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative z-0 bg-[#F6F8FC] pt-24 md:pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col md:flex-row gap-8 md:gap-16 relative">
        <div className="md:w-36 lg:w-44 shrink-0 flex flex-col items-center md:items-start pt-4 md:sticky md:top-[6.5rem] h-fit select-none">
          <span className="text-[10px] text-[#003DDA] tracking-[0.35em] uppercase font-bold mb-4 block text-center md:text-left w-full">
            What We Do
          </span>
          <div className="flex flex-row md:flex-col items-center justify-center md:justify-start gap-2.5 sm:gap-3 md:gap-4 font-display text-[1.75rem] sm:text-[2rem] md:text-[2.2rem] lg:text-[2.8rem] font-black text-[#001957] leading-none uppercase opacity-20 w-full pt-1 md:pt-4">
            {"SERVICES".split("").map((char, index) => (
              <span key={index} className="inline-block origin-center md:origin-left">
                {char}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 max-w-5xl pt-8 md:pt-16">
          <div className="relative">
            {SERVICES.map((svc, i) => (
              <ServiceCard key={svc.num} svc={svc} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#D5E0F5] p-7 md:p-9">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#47556E] mb-2">
              Industries
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-medium text-[#001957] mb-5 tracking-tight">
              Industries we work with
            </h3>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((item) => (
                <span
                  key={item}
                  className="text-xs md:text-sm border border-[#D5E0F5] bg-[#EDF2FF] text-[#001957] px-3.5 py-1.5 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[28px] bg-[#001957] border border-[#001957] text-white p-7 md:p-9">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#9DB6FF] mb-2">
              Why us
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-medium mb-5 tracking-tight text-white">
              Why choose us?
            </h3>
            <ul className="space-y-3">
              {WHY_US.map((item) => (
                <li key={item} className="text-sm md:text-base text-white/80 flex gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
