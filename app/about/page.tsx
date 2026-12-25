import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us – हमारे बारे में",
  description:
    "GUPTA PASHU AAHAR is a retail and wholesale animal feed shop at Ghoghraha Chowk, Jale Road, Darbhanga, Bihar. Product variety, customer service, retail and bulk supply, easy ordering and local availability.",
  path: "/about",
  keywords: ["about GUPTA PASHU AAHAR", "animal feed shop Darbhanga", "पशु आहार दुकान दरभंगा"],
});

export default function AboutPage() {
  return <AboutContent />;
}
