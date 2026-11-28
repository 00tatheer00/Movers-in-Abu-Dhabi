import { pageMeta } from "@/lib/meta";
import AboutPage from "./AboutPage";
export const generateMetadata = pageMeta((t) => [t.about.title, t.about.subtitle]);
export default function Page() { return <AboutPage />; }
