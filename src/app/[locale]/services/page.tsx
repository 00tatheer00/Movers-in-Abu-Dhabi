import { pageMeta } from "@/lib/meta";
import ServicesPage from "./ServicesPage";
export const generateMetadata = pageMeta((t) => [t.services.title, t.services.subtitle], "services");
export default function Page() { return <ServicesPage />; }
