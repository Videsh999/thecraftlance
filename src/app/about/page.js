import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ClosingCta from "@/components/layout/ClosingCta";
import ProcessTimeline from "@/components/layout/ProcessTimeline";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICES } from "@/lib/content/services";
import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About The Craft Lance | Founded by Videsh Thota",
  description:
    "Learn about The Craft Lance, a Hyderabad-based digital studio founded by Videsh Thota, and how we design websites, web apps, AI and automation for businesses.",
  path: "/about",
  image: "/og/about.png",
});

const FACTS = [
  ["Studio", "The Craft Lance"],
  ["Founder", "Videsh Thota"],
  ["Based in", "Hyderabad, Telangana, India"],
  ["Works with", "Clients internationally"],
  ["Focus", "Design and technology for websites, applications, AI and automation"],
];

export default function AboutPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          {
            "@type": "AboutPage",
            "@id": `${SITE_URL}/about#page`,
            url: absoluteUrl("/about"),
            name: "About The Craft Lance",
            mainEntity: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
        </div>
        <PageHero
          eyebrow="About"
          title="About The Craft Lance"
          summary="The Craft Lance is a digital studio founded by Videsh Thota, based in Hyderabad and working with clients internationally. The studio brings design and technology together to help businesses grow and run more efficiently."
        />
        <article className="max-w-6xl mx-auto px-6 md:px-10 py-16 space-y-14">
          <Reveal>
            <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[28px] border border-[#D5E0F5] bg-white p-7">
                <h2 className="text-2xl md:text-3xl font-medium mb-4">Who founded The Craft Lance?</h2>
                <p className="text-[#47556E] leading-relaxed mb-4">
                  The Craft Lance was founded by Videsh Thota.
                </p>
                <p className="text-[#47556E] leading-relaxed">
                  Founder profile:{" "}
                  <a href={SITE.founder.linkedin} className="text-[#003DDA] hover:text-[#001957]" rel="noopener noreferrer" target="_blank">
                    Videsh Thota on LinkedIn
                  </a>
                  .
                </p>
              </div>
              <aside className="rounded-[28px] bg-[#001957] text-white p-7">
                <h2 className="text-xl font-medium mb-5">Studio facts</h2>
                <dl className="space-y-4">
                  {FACTS.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[11px] tracking-[0.2em] uppercase text-[#9DB6FF]">{label}</dt>
                      <dd className="text-sm mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </section>
          </Reveal>

          <Reveal>
            <section className="rounded-[28px] border border-[#D5E0F5] bg-white p-7">
              <h2 className="text-2xl md:text-3xl font-medium mb-4">How do design and technology come together?</h2>
              <p className="text-[#47556E] leading-relaxed mb-4">
                Design decides how a website or application should work and how it should look. Technology builds that plan so people can use it. The Craft Lance keeps those two parts together: structure and interface first, then the build that makes the experience real.
              </p>
              <p className="text-[#47556E] leading-relaxed">
                The same approach applies when the work is an AI task, an automation or a marketing plan. The starting point is the business task, then the design of the path, then the tools that support it.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl md:text-3xl font-medium mb-6">What does the studio process look like?</h2>
              <p className="text-[#47556E] leading-relaxed mb-6">
                The homepage process is the same sequence used to describe the work: discovery, research, wireframes, interface design, development, testing and launch.
              </p>
              <ProcessTimeline />
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl md:text-3xl font-medium mb-6">What does The Craft Lance do?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="rounded-[24px] border border-[#D5E0F5] bg-white p-5 hover:border-[#003DDA]/40 transition-colors"
                  >
                    <h3 className="font-medium text-[#001957] mb-2">{service.title}</h3>
                    <p className="text-sm text-[#47556E] leading-relaxed">{service.short}</p>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>

          <ClosingCta title="Talk to The Craft Lance" />
        </article>
      </main>
    </SiteChrome>
  );
}
