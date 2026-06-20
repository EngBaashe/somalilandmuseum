// app/visit/tickets/page.tsx
import { Metadata } from "next";
import { ticketPrices, discountInfo } from "./data";
import TicketsClient from "@/app/visit/tickets/TicketsClient";

export const metadata: Metadata = {
  title: "Tickets & Admission | Somaliland National Museum",
  description:
    "Ticket prices, discounts, and booking information for the Somaliland National Museum.",
};

export default function TicketsPage() {
  return <TicketsClient ticketPrices={ticketPrices} discountInfo={discountInfo} />;
}