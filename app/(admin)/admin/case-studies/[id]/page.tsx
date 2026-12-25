import CompanyEditor from "@/app/components/AdminCaseStudies/CompanyEditor";

export default async function EditCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <CompanyEditor id={(await params).id} />;
}
