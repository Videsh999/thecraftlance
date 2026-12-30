import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ClosingCta from "@/components/layout/ClosingCta";
import ProcessTimeline from "@/components/layout/ProcessTimeline";
import FaqList from "@/components/pages/FaqList";
import Reveal from "@/components/motion/Reveal";
import ServiceMockup from "@/components/visuals/ServiceMockup";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICES, getService } from "@/lib/content/services";
import { INSIGHTS } from "@/lib/content/insights";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { breadcrumbNode, faqNode, graph, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: `/og/${service.slug}.png`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter(Boolean);
  const guides = INSIGHTS.filter((item) => item.relatedServices.includes(service.slug)).slice(0, 2);

  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          {
            "@type": "Service",
            name: service.title,
            description: service.summary,
            url: absoluteUrl(`/services/${service.slug}`),
            provider: { "@id": `${SITE_URL}/#organization` },
            areaServed: "Worldwide",
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          faqNode(service.faqs),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />
        </div>
        <PageHero eyebrow="Service" title={service.title} summary={service.summary} />
        <article className="max-w-6xl mx-auto px-6 md:px-10 py-16 space-y-14">
          <Reveal>
            <ServiceMockup slug={service.slug} />
          </Reveal>

          {service.sections.map((section) => (
            <Reveal key={section.h}>
              <section className="rounded-[28px] border border-[#D5E0F5] bg-white p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-medium mb-4 text-[#001957]">{section.h}</h2>
                <p className="text-[#47556E] leading-relaxed">{section.p}</p>
              </section>
            </Reveal>
          ))}

          <Reveal>
            <section>
              <h2 className="text-2xl md:text-3xl font-medium mb-6">How the work usually proceeds</h2>
              <ProcessTimeline />
            </section>
          </Reveal>

          <section>
            <h2 className="text-2xl md:text-3xl font-medium mb-6">Questions about {service.title}</h2>
            <FaqList items={service.faqs} heading="h3" />
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-4">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-flex rounded-full border border-[#D5E0F5] bg-white px-4 py-2 text-sm text-[#001957] hover:border-[#003DDA] hover:text-[#003DDA]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {guides.length ? (
            <section>
              <h2 className="text-2xl font-medium mb-4">Related guides</h2>
              <ul className="space-y-2">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={`/insights/${guide.slug}`} className="text-[#003DDA] hover:text-[#001957]">
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <ClosingCta />
        </article>
      </main>
    </SiteChrome>
  );
}
