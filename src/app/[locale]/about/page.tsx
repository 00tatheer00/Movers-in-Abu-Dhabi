import { pageMeta } from "@/lib/meta";
import AboutPage from "./AboutPage";
export const generateMetadata = pageMeta((t) => [t.about.title, t.about.subtitle], "about");
export default function Page() { return <AboutPage />; }
