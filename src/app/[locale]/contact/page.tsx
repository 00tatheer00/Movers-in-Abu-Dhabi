import { pageMeta } from "@/lib/meta";
import ContactPage from "./ContactPage";
export const generateMetadata = pageMeta((t) => [t.contact.title, t.contact.subtitle], "contact");
export default function Page() { return <ContactPage />; }
