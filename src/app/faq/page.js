import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import FaqList from "@/components/pages/FaqList";
import JsonLd from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/content/faqs";
import { breadcrumbNode, faqNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about The Craft Lance: who founded the studio, where it is based, which services it offers, and how to get in touch.",
  path: "/faq",
  image: "/og/faq.png",
});

export default function FaqPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          faqNode(FAQS),
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ])}
      />
      <main id="main" className="bg-black text-white min-h-screen">
        <div className="max-w-5xl mx-auto px-6 md:px-10 pt-32 md:pt-28">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
        </div>
        <PageHero
          eyebrow="FAQ"
          title="Frequently asked questions"
          summary="Short answers about The Craft Lance, the founder, the studio’s location, and the services on offer."
        />
        <section className="max-w-5xl mx-auto px-6 md:px-10 py-16">
          <FaqList items={FAQS} />
          <p className="mt-10 text-zinc-400">
            Still deciding? Browse{" "}
            <Link href="/services" className="text-[#9DB6FF] hover:text-white">
              services
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-[#9DB6FF] hover:text-white">
              contact The Craft Lance
            </Link>
            .
          </p>
        </section>
      </main>
    </SiteChrome>
  );
}
