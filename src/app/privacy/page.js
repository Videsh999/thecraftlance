import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | The Craft Lance",
  description:
    "How The Craft Lance collects and uses information from the contact form and email, and how to reach us about privacy questions.",
  path: "/privacy",
  image: "/og/privacy.png",
});

export default function PrivacyPage() {
  return (
    <SiteChrome>
      <JsonLd
        data={graph([
          breadcrumbNode([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ])}
      />
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen pt-32 pb-20 px-6 md:px-14">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] text-[#003DDA] tracking-[0.35em] uppercase mb-4 block font-semibold">
            Legal
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-8">
            Privacy Policy
          </h1>
          <p className="text-[#47556E] text-xs mb-8">Last Updated: August 7, 2026</p>

          <div className="space-y-8 text-[#47556E] text-sm md:text-base leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you fill out our contact form or send us an email. This information may include your name, email address, company name, project details, and any other information you choose to provide.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to communicate with you, process your project inquiries, deliver our design and engineering services, and optimize your experience on our website.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">3. Data Sharing and Service Providers</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may use trusted third-party service providers (like Formspree for forms processing) to help us operate our business and website, subject to strict confidentiality terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">4. Cookies and Analytics</h2>
              <p>
                Our website may use basic cookies or analytics tags to analyze traffic patterns, personalize content, and improve site loading performance. You can choose to disable cookies in your browser settings if you prefer.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg md:text-xl font-bold text-[#001957] tracking-tight">5. Contact Us</h2>
              <p>
                If you have any questions or concerns about this Privacy Policy, please contact us at:{" "}
                <a href="mailto:thecraftlance@gmail.com" className="text-[#003DDA] hover:underline">
                  thecraftlance@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
