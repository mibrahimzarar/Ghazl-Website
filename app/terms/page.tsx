import { LegalPage } from "@/components/layout/LegalPage";
import { termsContent } from "@/lib/content";

export default function TermsPage() {
  return (
    <LegalPage
      title={termsContent.title}
      lastUpdated={termsContent.lastUpdated}
      sections={termsContent.sections}
    />
  );
}
