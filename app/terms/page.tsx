// app/terms/page.tsx
import { Metadata } from "next";
import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms of Use | Somaliland National Museum",
  description:
    "Read the Terms of Use for the Somaliland National Museum website. Learn about permitted use, user conduct, and legal disclaimers.",
};

export default function TermsPage() {
  return <TermsClient />;
}