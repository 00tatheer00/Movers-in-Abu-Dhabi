import { Building2, Briefcase, House, Package, Route, Sofa, Warehouse, Wrench, type LucideIcon } from "lucide-react";
export const serviceIcons: Record<string, LucideIcon> = {
  apartment: Building2, villa: House, office: Briefcase, packing: Package,
  assembly: Wrench, intercity: Route, single: Sofa, storage: Warehouse, small: Sofa,
};
export const serviceTints: Record<string, string> = {
  apartment: "from-[#ff7a2f] to-[#ffb340]", villa: "from-[#1b3d8f] to-[#4f7cff]", office: "from-[#0f2557] to-[#2850b8]",
  packing: "from-[#c99a62] to-[#eccb8a]", assembly: "from-[#13b5a3] to-[#5eead4]", intercity: "from-[#ff5f6d] to-[#ffc371]",
  single: "from-[#7c5cff] to-[#b39dff]", storage: "from-[#334155] to-[#64748b]", small: "from-[#7c5cff] to-[#b39dff]",
};
