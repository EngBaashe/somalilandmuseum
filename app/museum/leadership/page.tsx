// app/museum/leadership/page.tsx
import { Metadata } from "next";
import LeadershipClient from "./LeadershipClient";

export const metadata: Metadata = {
  title: "Leadership | Somaliland National Museum",
  description:
    "Meet the leadership team and board of trustees of the Somaliland National Museum.",
};

export default function LeadershipPage() {
  return <LeadershipClient />;
}