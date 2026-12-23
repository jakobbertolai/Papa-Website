import SitePage from "../../../components/SitePage";
import { buildMetadata } from "../../../components/pageMeta";
export const metadata = buildMetadata("de", "services");
export default function Page() { return <SitePage language="de" page="services" />; }
