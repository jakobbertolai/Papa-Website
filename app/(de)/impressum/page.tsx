import SitePage from "../../../components/SitePage";
import { buildMetadata } from "../../../components/pageMeta";

export const metadata = buildMetadata("de", "imprint");

export default function ImprintPage() {
  return <SitePage language="de" page="imprint" />;
}
