// app/contact/page.tsx
import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | Somaliland National Museum",
  description:
    "Get in touch with the Somaliland National Museum. Contact us for inquiries, partnerships, or to plan your visit.",
};

export default function ContactPage() {
  return <ContactClient />;
}