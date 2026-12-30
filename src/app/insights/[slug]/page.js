import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { INSIGHTS, getInsight } from "@/lib/content/insights";
import { getService } from "@/lib/content/services";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.title,
    description: insight.description,
    path: `/insights/${insight.slug}`,
    image: `/og/${insight.slug}.png`,
    type: "article",
  });
}

export default async function InsightPage({ params }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();
  const services = insight.relatedServices.map(getService).filter(Boolean);

  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          {
            "@type": "Article",
            headline: insight.title,
            description: insight.description,
            url: absoluteUrl(`/insights/${insight.slug}`),
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: insight.title, path: `/insights/${insight.slug}` },
          ]),
        ])}
      />
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: insight.title, path: `/insights/${insight.slug}` },
            ]}
          />
        </div>
        <PageHero eyebrow="Guide" title={insight.title} summary={insight.summary} />
        <article className="max-w-5xl mx-auto px-6 md:px-10 py-16 space-y-10">
          {insight.sections.map((section) => (
            <section key={section.h}>
              <h2 className="text-2xl md:text-3xl font-medium mb-4">{section.h}</h2>
              <p className="text-zinc-300 leading-relaxed">{section.p}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-medium mb-4">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm hover:border-[#9DB6FF]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </SiteChrome>
  );
}
