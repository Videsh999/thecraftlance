import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteChrome>
      <main id="main" className="bg-[#F6F8FC] text-[#001957] min-h-screen px-6 pt-36 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <img
            src="/brand/logo-symbol-blue.svg"
            alt="The Craft Lance"
            width={120}
            height={80}
            className="mx-auto mb-8 h-16 w-auto"
          />
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#003DDA] mb-4">404</p>
          <h1 className="font-display text-4xl md:text-5xl font-medium mb-4">Page not found</h1>
          <p className="text-[#47556E] mb-8">
            That address is not a page on The Craft Lance website. You can return home or browse services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="rounded-full bg-[#003DDA] text-white px-6 py-3 text-sm font-semibold">
              Back to home
            </Link>
            <Link href="/services" className="rounded-full border border-[#D5E0F5] px-6 py-3 text-sm">
              View services
            </Link>
          </div>
        </div>
      </main>
    </SiteChrome>
  );
}
