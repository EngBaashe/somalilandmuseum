// app/privacy/page.tsx
import { Metadata } from "next";
import PrivacyClient from "@/app/privacy/PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Somaliland National Museum",
  description:
    "Read the privacy policy of the Somaliland National Museum. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}