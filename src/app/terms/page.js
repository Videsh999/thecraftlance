import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service | The Craft Lance",
  description:
    "Terms of Service for The Craft Lance website, covering use of the site, services, intellectual property and liability.",
  path: "/terms",
  image: "/og/terms.png",
});

export default function TermsPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen pt-32 pb-20 px-6 md:px-14">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] text-[#003DDA] tracking-[0.35em] uppercase mb-4 block font-semibold">
            Legal
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-8">
            Terms of Service
          </h1>
          <p className="text-[#47556E] text-xs mb-8">Last Updated: August 7, 2026</p>

          <div className="space-y-8 text-[#47556E] text-sm md:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">1. Acceptance of Terms</h2>
              <p>
                By accessing or using our website, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our site or our services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">2. Scope of Services</h2>
              <p>
                The Craft Lance provides design, software development, social media management, SEO, and automation consulting services. All projects, deliverables, timelines, and payment structures are governed by individual client agreements and statements of work.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">3. Intellectual Property</h2>
              <p>
                All materials on this website, including design elements, texts, code samples, logos, graphics, and images, are the property of The Craft Lance and are protected by applicable intellectual property laws. You may not copy or redistribute any content without our prior written consent.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">4. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, The Craft Lance shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from your use of this website, information contained within it, or our services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">5. Amendments</h2>
              <p>
                We reserve the right to modify these Terms of Service at any time. Changes will be posted to this page, and your continued use of our website constitutes acceptance of the modified terms.
              </p>
            </section>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
