import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { cookiePolicy } from "@/lib/data/policies";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: "Cookie Policy", description: "How Highlandtown Dental Group uses cookies and similar technologies on this website.", path: "/cookie-policy/" });

export default function CookiePage() {
  return (
    <PolicyPage
      title="Cookie Policy"
      blocks={cookiePolicy}
      crumbs={[{ name: "Home", path: "/" }, { name: "Cookie Policy", path: "/cookie-policy/" }]}
      note="Staging note: this site currently loads no analytics or advertising cookies. The policy text is carried over from the live site and references a 'Your Privacy Choices' consent tool that will be added with the practice's tracking at launch."
    />
  );
}
