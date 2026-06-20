// app/accessibility/page.tsx
import { Metadata } from "next";
import AccessibilityClient from "./AccessibilityClient";

export const metadata: Metadata = {
  title: "Accessibility Statement | Somaliland National Museum",
  description:
    "Read the accessibility statement of the Somaliland National Museum. We are committed to making our website inclusive for all visitors.",
};

export default function AccessibilityPage() {
  return <AccessibilityClient />;
}