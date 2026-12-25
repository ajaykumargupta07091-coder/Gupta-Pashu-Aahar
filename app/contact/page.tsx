import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact – संपर्क करें",
  description:
    "Contact GUPTA PASHU AAHAR, Ghoghraha Chowk, Jale Road, Near Government School, Darbhanga, Bihar, India. Phone & WhatsApp: 9304879053. Open every day, 8:00 AM – 8:00 PM.",
  path: "/contact",
  keywords: [
    "GUPTA PASHU AAHAR contact",
    "animal feed shop Ghoghraha Chowk",
    "पशु आहार दरभंगा संपर्क",
  ],
});

export default function ContactPage() {
  return <ContactContent />;
}
