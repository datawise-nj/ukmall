import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LegalPage from "@/components/LegalPage";
import { terms, termsEffectiveDate } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions governing the use of the UK Mall website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" eyebrow="Legal" />
      <LegalPage blocks={terms} meta={`Effective Date: ${termsEffectiveDate}`} />
    </>
  );
}
