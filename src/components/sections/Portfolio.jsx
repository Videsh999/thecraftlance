"use client";

const PROJECTS = [
  {
    id: 1,
    name: "The OH !",
    tag: "Cloud Kitchen",
    description: "Premium online cloud kitchen ordering platform with gourmet menu options.",
    img: "https://theoh.in/theoh!.jpg",
    link: "https://theoh.in/",
  },
  {
    id: 2,
    name: "Rotomaker",
    tag: "VFX Company",
    description: "Global visual effects studio specializing in high-precision rotoscoping, paint, and prep work.",
    img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&q=80",
    link: "https://rotomaker-rho.vercel.app/",
  },
  {
    id: 3,
    name: "Vasundhara Jewellers",
    tag: "Luxury Jewellery",
    description: "Exquisite luxury jewellery brand showcase highlighting heritage craftsmanship, bespoke bridal collections, and timeless design.",
    img: "/projects/vasundhara.png",
    link: "https://vasundhra.vercel.app/",
    banner: true,
  },
  {
    id: 4,
    name: "Hospital Dashboard",
    tag: "AI Dashboard",
    description: "Advanced prediction engine and market intelligence platform.",
    img: "https://user-images.githubusercontent.com/97469459/233842844-10f7d76d-c2d5-46bb-a413-1875b5771230.jpg",
    link: "https://hospital-app-black-mu.vercel.app",
  },
  {
    id: 5,
    name: "Ugadi Ventures",
    tag: "Real Estate",
    description: "Strategic real estate development and investment platform showcasing premium gated communities, open plots, and commercial ventures.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    link: "https://ugadi-ventures.vercel.app/",
  }
];

function ArrowUpRightIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function getProjectLink(project) {
  if (!project?.link) return null;
  if (/^https?:\/\//i.test(project.link)) return project.link;
  return `https://${project.link}`;
}

export default function Portfolio() {
  return (
    <section
      id="work"
      className="relative w-full py-16 sm:py-24 md:py-28 bg-[#EDF2FF] text-[#001957] overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 25, 87, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 25, 87, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: "center center",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(0, 61, 218, 0.08) 0%, transparent 70%)"
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-[#003DDA]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#47556E] font-mono">
              Selected Projects
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#001957]">
            Our Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, index) => {
            const link = getProjectLink(project);
            const featured = index === 0;

            return (
              <article
                key={project.id}
                className={`group relative flex flex-col justify-between min-h-[360px] sm:min-h-[420px] rounded-[2rem] border border-[#D5E0F5] bg-[#001957] overflow-hidden shadow-[0_18px_50px_rgba(0,25,87,0.12)] p-6 sm:p-8 ${featured ? "md:col-span-2 md:min-h-[460px]" : ""}`}
              >
                <div className="absolute inset-0 z-0 overflow-hidden">
                  {project.banner ? (
                    <div className="relative w-full h-full flex flex-col items-center justify-start pt-16 sm:pt-20 px-6 sm:px-10 bg-[#001957]">
                      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-80 h-44 bg-[#003DDA]/20 rounded-full blur-3xl pointer-events-none" />
                      <div className="relative w-full max-w-[360px] flex items-center justify-center py-7 px-8 rounded-2xl border border-white/15 bg-[#001957]/80">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.img}
                          alt={project.name}
                          className="w-full h-auto max-h-14 sm:max-h-16 object-contain"
                          draggable={false}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#001957] via-[#001957]/85 to-transparent pointer-events-none" />
                    </div>
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.img}
                        alt={project.name}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#001957] via-[#001957]/75 to-[#001957]/35" />
                    </>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-white font-semibold bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
                    {project.tag}
                  </span>
                  <span className="font-mono text-xs text-white/80 tracking-widest font-semibold bg-[#001957]/80 border border-white/10 px-3 py-1.5 rounded-full">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative z-10 mt-auto pt-6">
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <a
                      href={link || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live project ${project.name}`}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white"
                    >
                      <span>Explore Project</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#001957]">
                        <ArrowUpRightIcon />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
