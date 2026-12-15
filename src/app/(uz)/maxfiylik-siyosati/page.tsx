import type { Metadata } from "next";
import Privacy, { PRIVACY_META, privacyAlternates } from "@/views/Privacy";

const L = "uz";

export const metadata: Metadata = { ...PRIVACY_META[L], alternates: privacyAlternates(L) };

export default function Page() {
  return <Privacy lang={L} />;
}
