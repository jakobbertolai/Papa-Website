import SitePage from "../../../../components/SitePage";
import { buildMetadata } from "../../../../components/pageMeta";
export const metadata = buildMetadata("de", "manualMedicine");
export default function Page() { return <SitePage language="de" page="manualMedicine" />; }
