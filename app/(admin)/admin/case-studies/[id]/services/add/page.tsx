import ServiceEditor from "@/app/components/AdminCaseStudies/ServiceEditor";

export default async function AddServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ServiceEditor companyId={(await params).id} />;
}
