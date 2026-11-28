import { pageMeta } from "@/lib/meta";
import AreasPage from "./AreasPage";
export const generateMetadata = pageMeta((t) => [t.areas.title, t.areas.subtitle]);
export default function Page() { return <AreasPage />; }
