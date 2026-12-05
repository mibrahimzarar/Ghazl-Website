import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { childSafetyContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Child Safety Standards — Ghazl",
  description:
    "Ghazl's standards against child sexual abuse and exploitation (CSAE), and how to report a concern.",
};

export default function ChildSafetyPage() {
  return (
    <LegalPage
      title={childSafetyContent.title}
      lastUpdated={childSafetyContent.lastUpdated}
      sections={childSafetyContent.sections}
    />
  );
}
