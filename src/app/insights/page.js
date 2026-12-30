import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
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
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]} />
        </div>
        <PageHero
          eyebrow="Insights"
          title="Guides from The Craft Lance"
          summary="Evergreen notes on websites, custom applications, AI tasks and digital transformation. These guides explain the work; they are not case studies."
        />
        <section className="max-w-5xl mx-auto px-6 md:px-10 py-16 grid gap-5">
          {INSIGHTS.map((item) => (
            <Link
              key={item.slug}
              href={`/insights/${item.slug}`}
              className="rounded-[28px] border border-white/10 p-7 hover:border-[#9DB6FF]/50 transition-colors"
            >
              <h2 className="text-2xl font-medium mb-3">{item.title}</h2>
              <p className="text-zinc-400 leading-relaxed">{item.summary}</p>
            </Link>
          ))}
        </section>
      </main>
    </SiteChrome>
  );
}
