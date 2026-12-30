import ClientWrapper from "@/components/ClientWrapper";
import JsonLd from "@/components/seo/JsonLd";
import { graph } from "@/lib/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "The Craft Lance — Official Website | Digital Agency in Hyderabad",
    description:
      "The Craft Lance, founded by Videsh Thota, is based in Hyderabad and works with clients internationally. Explore our websites, web applications, AI, automation and digital marketing.",
    path: "/",
  }),
  title: {
    absolute: "The Craft Lance — Official Website | Digital Agency in Hyderabad",
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={graph([])} />
      <ClientWrapper />
    </>
  );
}
