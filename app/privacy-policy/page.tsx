import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { privacyPolicy } from "@/lib/data/policies";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy", description: "How Highlandtown Dental Group uses personal information collected on this website.", path: "/privacy-policy/" });

export default function PrivacyPage() {
  return <PolicyPage title="Privacy Policy" blocks={privacyPolicy} crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy/" }]} />;
}
