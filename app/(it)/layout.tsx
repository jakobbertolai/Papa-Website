import "../globals.css";
import RootDocument from "../../components/RootDocument";
import { rootMetadata } from "../../components/pageMeta";

export const metadata = rootMetadata("it");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument language="it">{children}</RootDocument>;
}
