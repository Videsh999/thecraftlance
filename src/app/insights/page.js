import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ClosingCta from "@/components/layout/ClosingCta";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { INSIGHTS } from "@/lib/content/insights";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights",
  description:
    "Practical guides from The Craft Lance on planning a website, choosing a custom web application, starting with AI, and sequencing digital transformation.",
  path: "/insights",
  image: "/og/insights.png",
});

export default function InsightsPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]} />
        </div>
        <PageHero
          eyebrow="Insights"
          title="Guides from The Craft Lance"
          summary="Evergreen notes on websites, custom applications, AI tasks and digital transformation. These guides explain the work; they are not case studies."
        />
        <section className="max-w-6xl mx-auto px-6 md:px-10 py-16 grid gap-5">
          {INSIGHTS.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.05}>
              <Link
                href={`/insights/${item.slug}`}
                className="block rounded-[28px] border border-[#D5E0F5] bg-white p-7 hover:border-[#003DDA]/40 transition-colors"
              >
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#003DDA] mb-3">Guide</p>
                <h2 className="text-2xl font-medium mb-3 text-[#001957]">{item.title}</h2>
                <p className="text-[#47556E] leading-relaxed">{item.summary}</p>
              </Link>
            </Reveal>
          ))}
          <ClosingCta />
        </section>
      </main>
    </SiteChrome>
  );
}
