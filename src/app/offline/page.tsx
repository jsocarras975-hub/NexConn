import type { Metadata } from "next";
import { OfflinePage } from "@/components/offline-page";

export const metadata: Metadata = { title: "Offline | N3xUs Konc3pt'z" };

export default function Offline() {
  return <OfflinePage locale="en" />;
}
