import SitePage from "../../../../components/SitePage";
import { buildMetadata } from "../../../../components/pageMeta";

export const metadata = buildMetadata("it", "privacy");

export default function ItalianPrivacyPage() {
  return <SitePage language="it" page="privacy" />;
}
