import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("home", "en");

export default function Page() {
  return <HomeView locale="en" />;
}
