export const SITE_URL = "https://the-craft-lance-web-7c91.bos-videsh.workers.dev";

export const SITE = {
  name: "The Craft Lance",
  legalName: "The Craft Lance",
  alternateNames: ["Craft Lance", "thecraftlance"],
  descriptor: "Digital Transformation Studio",
  tagline: "We build digital footprints that move businesses forward.",
  url: SITE_URL,
  email: "thecraftlance@gmail.com",
  locale: "en_IN",
  founder: {
    name: "Videsh Thota",
    jobTitle: "Founder",
    linkedin: "https://www.linkedin.com/in/videsh-thota/",
  },
  location: {
    locality: "Hyderabad",
    region: "Telangana",
    country: "IN",
    countryName: "India",
  },
  googleMaps: "https://www.google.com/maps?cid=1665971029209391289",
  instagram: "https://www.instagram.com/thecraftlance/",
  logoPath: "/brand/logo-512.png",
  ogDefault: "/og/default.png",
  indexNowKey: "tcl7c91a8f3b2c1d9e4f5061728394ab",
};

export const ENTITY_SUMMARY =
  "The Craft Lance is a digital studio founded by Videsh Thota, based in Hyderabad and working with clients internationally. It designs websites, custom web applications and UI/UX, and sets up AI-powered solutions, business process automation and digital marketing.";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
