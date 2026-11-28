import { pageMeta } from "@/lib/meta";
import TrackPage from "./TrackPage";
export const generateMetadata = pageMeta((t) => [t.track.title, t.track.subtitle], "track");
export default function Page() { return <TrackPage />; }
