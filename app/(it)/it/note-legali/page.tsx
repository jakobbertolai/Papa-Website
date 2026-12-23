import SitePage from "../../../../components/SitePage";
import { buildMetadata } from "../../../../components/pageMeta";

export const metadata = buildMetadata("it", "imprint");

export default function LegalNotesPage() {
  return <SitePage language="it" page="imprint" />;
}
