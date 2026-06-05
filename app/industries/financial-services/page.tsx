import { industries } from "@/lib/data/industries";
import IndustryDetailTemplate from "@/components/shared/IndustryDetailTemplate";
import { notFound } from "next/navigation";

export default function IndustryPage() {
  const industry = industries.find((i) => i.slug === "financial-services");
  if (!industry) return notFound();
  return <IndustryDetailTemplate industry={industry} />;
}
