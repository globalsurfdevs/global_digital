import ServiceEditor from "@/app/components/AdminCaseStudies/ServiceEditor";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string; serviceId: string }>;
}) {
  const { id, serviceId } = await params;
  return <ServiceEditor companyId={id} id={serviceId} />;
}
