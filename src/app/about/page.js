import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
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
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
        </div>
        <PageHero
          eyebrow="About"
          title="About The Craft Lance"
          summary="The Craft Lance is a digital studio based in Hyderabad, working with clients internationally. We bring design and technology together to help businesses grow and run more efficiently."
        />
        <article className="max-w-5xl mx-auto px-6 md:px-10 py-16 space-y-12">
          <section>
            <h2 className="text-2xl md:text-3xl font-medium mb-4">Who founded The Craft Lance?</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              The Craft Lance was founded by Videsh Thota. He is the founder of the studio.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Founder profile:{" "}
              <a
                href={SITE.founder.linkedin}
                className="text-[#9DB6FF] hover:text-white"
                rel="noopener noreferrer"
                target="_blank"
              >
                Videsh Thota on LinkedIn
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl font-medium mb-4">What does The Craft Lance do?</h2>
            <p className="text-zinc-300 leading-relaxed mb-6">
              The studio designs websites and custom web applications, designs UI/UX, and sets up AI-powered solutions, business process automation and digital marketing.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-[#9DB6FF] hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl font-medium mb-4">Where does The Craft Lance work?</h2>
            <p className="text-zinc-300 leading-relaxed">
              The Craft Lance is based in Hyderabad, India, and works with clients internationally.
            </p>
          </section>
          <section className="flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-[#003DDA] hover:text-white">
              Start a project
            </Link>
            <Link href="/faq" className="rounded-full border border-white/15 px-6 py-3 text-sm hover:border-[#9DB6FF]">
              Read the FAQ
            </Link>
          </section>
        </article>
      </main>
    </SiteChrome>
  );
}
