import SitePage from "../../../components/SitePage";
import { buildMetadata } from "../../../components/pageMeta";
export const metadata = buildMetadata("de", "about");
export default function Page() { return <SitePage language="de" page="about" />; }
