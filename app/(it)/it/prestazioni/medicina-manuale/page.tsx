import SitePage from "../../../../../components/SitePage";
import { buildMetadata } from "../../../../../components/pageMeta";
export const metadata = buildMetadata("it", "manualMedicine");
export default function Page() { return <SitePage language="it" page="manualMedicine" />; }
