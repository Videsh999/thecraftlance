import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";

export function pageMetadata({
  title,
  description,
  path,
  image = SITE.ogDefault,
  type = "website",
}) {
  const url = path === "/" ? "/" : path;
  const ogImage = image.startsWith("http") ? image : image;
  return {
    title: title.includes("The Craft Lance") ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: SITE.locale,
      url,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function organizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(SITE.logoPath),
      width: 512,
      height: 512,
    },
    image: absoluteUrl(SITE.ogDefault),
    email: SITE.email,
    description:
      "The Craft Lance is a digital studio founded by Videsh Thota, based in Hyderabad and working with clients internationally. It offers website design and development, custom web applications, UI/UX design, AI-powered solutions, business process automation and digital marketing.",
    areaServed: "Worldwide",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.locality,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.country,
    },
    founder: { "@id": `${SITE_URL}/#videsh-thota` },
    sameAs: [SITE.instagram, SITE.googleMaps],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function personNode() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#videsh-thota`,
    name: SITE.founder.name,
    jobTitle: SITE.founder.jobTitle,
    url: absoluteUrl("/about"),
    worksFor: { "@id": `${SITE_URL}/#organization` },
    sameAs: [SITE.founder.linkedin],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE.name,
    alternateName: SITE.alternateNames,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbNode(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqNode(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function graph(nodes) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), personNode(), websiteNode(), ...nodes],
  };
}
