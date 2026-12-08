import type { Metadata } from "next";
import { RedirectStub } from "@/components/RedirectStub";

export const metadata: Metadata = { title: "Services", robots: { index: false, follow: false }, alternates: { canonical: "/services/" } };

export default function Page() {
  return <RedirectStub to="/services/" label="our services" />;
}
