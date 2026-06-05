import { services } from "@/lib/data/services";
import ServiceDetailTemplate from "@/components/shared/ServiceDetailTemplate";
import { notFound } from "next/navigation";

export default function ServicePage() {
  const service = services.find((s) => s.slug === "anti-fraud-training");
  if (!service) return notFound();
  return <ServiceDetailTemplate service={service} />;
}
