import Link from "next/link";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FaqList from "@/components/pages/FaqList";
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
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />
        </div>
        <PageHero eyebrow="Service" title={service.title} summary={service.summary} />
        <article className="max-w-5xl mx-auto px-6 md:px-10 py-16 space-y-12">
          <figure className="rounded-[28px] overflow-hidden border border-white/10 bg-[#001957]">
            <img
              src={`/og/${service.slug}.png`}
              alt={`Concept visual for ${service.title} by The Craft Lance`}
              width={1200}
              height={630}
              className="w-full h-auto"
            />
            <figcaption className="px-5 py-3 text-xs tracking-[0.2em] uppercase text-[#9DB6FF]">
              Concept visual — not a client project
            </figcaption>
          </figure>

          {service.sections.map((section) => (
            <section key={section.h}>
              <h2 className="text-2xl md:text-3xl font-medium mb-4">{section.h}</h2>
              <p className="text-zinc-300 leading-relaxed">{section.p}</p>
            </section>
          ))}

          <section>
            <h2 className="text-2xl md:text-3xl font-medium mb-6">Questions about {service.title}</h2>
            <FaqList items={service.faqs} />
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-4">Related services</h2>
            <ul className="flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-200 hover:border-[#9DB6FF] hover:text-white"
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
                    <Link href={`/insights/${guide.slug}`} className="text-[#9DB6FF] hover:text-white">
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="rounded-[28px] border border-white/10 p-8">
            <h2 className="text-2xl font-medium mb-3">Start a project</h2>
            <p className="text-zinc-300 mb-6">
              Tell The Craft Lance about the work you want to do. We are based in Hyderabad and work with clients internationally.
            </p>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-[#003DDA] hover:text-white transition-colors"
            >
              Start a project
            </Link>
          </section>
        </article>
      </main>
    </SiteChrome>
  );
}
