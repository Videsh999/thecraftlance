import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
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
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        </div>
        <PageHero
          eyebrow="Services"
          title="Services from The Craft Lance"
          summary="The Craft Lance designs websites and custom web applications, designs UI/UX, and sets up AI-powered solutions, automation and digital marketing for businesses in Hyderabad and internationally."
        />
        <section className="max-w-5xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-[28px] border border-white/10 bg-zinc-950/50 p-7 hover:border-[#9DB6FF]/50 transition-colors"
            >
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#9DB6FF] mb-3">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="text-2xl font-medium mb-3 group-hover:text-[#9DB6FF] transition-colors">
                {service.title}
              </h2>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{service.short}</p>
            </Link>
          ))}
        </section>
        <section className="max-w-5xl mx-auto px-6 md:px-10 pb-20">
          <p className="text-zinc-400">
            Looking for a starting point? Read the{" "}
            <Link href="/insights" className="text-[#9DB6FF] hover:text-white">
              insights guides
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-[#9DB6FF] hover:text-white">
              start a project
            </Link>
            .
          </p>
        </section>
      </main>
    </SiteChrome>
  );
}
