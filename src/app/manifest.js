import { SITE } from "@/lib/site";

export default function manifest() {
  return {
    name: SITE.name,
    short_name: "Craft Lance",
    description:
      "The Craft Lance is a digital studio founded by Videsh Thota, based in Hyderabad and working with clients internationally.",
    start_url: "/",
    display: "standalone",
    background_color: "#001957",
    theme_color: "#003DDA",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
