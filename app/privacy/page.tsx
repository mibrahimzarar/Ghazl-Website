import { LegalPage } from "@/components/layout/LegalPage";
import { privacyContent } from "@/lib/content";

export default function PrivacyPage() {
  return (
    <LegalPage
      title={privacyContent.title}
      lastUpdated={privacyContent.lastUpdated}
      sections={privacyContent.sections}
    />
  );
}
