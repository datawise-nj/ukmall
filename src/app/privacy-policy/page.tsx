import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LegalPage from "@/components/LegalPage";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How UK Mall collects, uses and protects information from visitors to ukmall.pk.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" eyebrow="Legal" />
      <LegalPage blocks={privacyPolicy} />
    </>
  );
}
