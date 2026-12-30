import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ClosingCta from "@/components/layout/ClosingCta";
import Reveal from "@/components/motion/Reveal";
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
            datePublished: "2026-12-30",
            dateModified: "2026-12-30",
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntityOfPage: absoluteUrl(`/insights/${insight.slug}`),
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: insight.title, path: `/insights/${insight.slug}` },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: insight.title, path: `/insights/${insight.slug}` },
            ]}
          />
        </div>
        <PageHero eyebrow="Guide" title={insight.title} summary={insight.summary} />
        <article className="max-w-6xl mx-auto px-6 md:px-10 py-16 space-y-8">
          {insight.sections.map((section) => (
            <Reveal key={section.h}>
              <section className="rounded-[28px] border border-[#D5E0F5] bg-white p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-medium mb-4 text-[#001957]">{section.h}</h2>
                <p className="text-[#47556E] leading-relaxed">{section.p}</p>
              </section>
            </Reveal>
          ))}
          <section>
            <h2 className="text-2xl font-medium mb-4">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex rounded-full border border-[#D5E0F5] bg-white px-4 py-2 text-sm hover:border-[#003DDA]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <ClosingCta />
        </article>
      </main>
    </SiteChrome>
  );
}
