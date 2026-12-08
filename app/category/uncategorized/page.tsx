import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = { title: "Blog", robots: { index: false, follow: false }, alternates: { canonical: "/patient-resources/blog/" } };

export default function Page() {
  return <RedirectStub to="/patient-resources/blog/" label="the blog" />;
}
