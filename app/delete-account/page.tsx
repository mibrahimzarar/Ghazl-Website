import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { deleteAccountContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Delete Your Account — Ghazl",
  description: "How to permanently delete your Ghazl account and what data is removed.",
};

export default function DeleteAccountPage() {
  return (
    <LegalPage
      title={deleteAccountContent.title}
      lastUpdated={deleteAccountContent.lastUpdated}
      sections={deleteAccountContent.sections}
    />
  );
}
