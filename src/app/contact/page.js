import SiteChrome from "@/components/layout/SiteChrome";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact The Craft Lance",
  description:
    "Contact The Craft Lance about a website, web application, AI or automation project. Based in Hyderabad, working with clients internationally.",
  path: "/contact",
  image: "/og/contact.png",
});

export default function ContactPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          {
            "@type": "ContactPage",
            "@id": `${SITE_URL}/contact#page`,
            url: absoluteUrl("/contact"),
            name: "Contact The Craft Lance",
            mainEntity: { "@id": `${SITE_URL}/#organization` },
          },
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] pt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-14 pt-28 pb-6">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#003DDA] font-semibold mb-4">
            Contact
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[#001957] mb-4">
            Contact The Craft Lance
          </h1>
          <p className="text-[#47556E] max-w-2xl leading-relaxed">
            The Craft Lance is based in Hyderabad and works with clients internationally. Use the form below or email thecraftlance@gmail.com about a website, web application, AI or automation project.
          </p>
        </div>
        <Contact />
      </main>
    </SiteChrome>
  );
}
