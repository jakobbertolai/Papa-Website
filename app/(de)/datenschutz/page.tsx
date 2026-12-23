import SitePage from "../../../components/SitePage";
import { buildMetadata } from "../../../components/pageMeta";

export const metadata = buildMetadata("de", "privacy");

export default function PrivacyPage() {
  return <SitePage language="de" page="privacy" />;
}
