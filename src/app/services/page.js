import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ClosingCta from "@/components/layout/ClosingCta";
import Reveal from "@/components/motion/Reveal";
import ServiceMockup from "@/components/visuals/ServiceMockup";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICES } from "@/lib/content/services";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services | The Craft Lance",
  description:
    "Website design and development, custom web applications, UI/UX, AI solutions, automation, digital marketing and digital transformation by The Craft Lance.",
  path: "/services",
  image: "/og/services.png",
});

export default function ServicesPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        </div>
        <PageHero
          eyebrow="Services"
          title="Services from The Craft Lance"
          summary="The Craft Lance designs websites and custom web applications, designs UI/UX, and sets up AI-powered solutions, automation and digital marketing for businesses in Hyderabad and internationally."
        />
        <section className="max-w-6xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <Link
                href={`/services/${service.slug}`}
                className="group block rounded-[28px] border border-[#D5E0F5] bg-white p-5 shadow-[0_16px_40px_rgba(0,25,87,0.06)] hover:border-[#003DDA]/40 hover:-translate-y-0.5 transition"
              >
                <ServiceMockup slug={service.slug} compact />
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#003DDA] mt-4 mb-2">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="text-2xl font-medium mb-3 text-[#001957] group-hover:text-[#003DDA] transition-colors">
                  {service.title}
                </h2>
                <p className="text-[#47556E] leading-relaxed text-sm md:text-base">{service.short}</p>
              </Link>
            </Reveal>
          ))}
        </section>
        <section className="max-w-6xl mx-auto px-6 md:px-10 pb-20">
          <ClosingCta />
        </section>
      </main>
    </SiteChrome>
  );
}
