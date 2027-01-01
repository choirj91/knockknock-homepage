import CasesPage, { casesMetadata } from "@/components/CasesPage";

export const metadata = casesMetadata(1);

export default function CasesIndex() {
  return <CasesPage page={1} />;
}
