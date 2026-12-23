import SitePage from "../../components/SitePage";
import { buildMetadata } from "../../components/pageMeta";

export const metadata = buildMetadata("de", "home");

export default function HomePage() {
  return <SitePage language="de" page="home" />;
}
