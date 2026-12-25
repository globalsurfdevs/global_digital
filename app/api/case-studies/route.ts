import {
  CaseStudyCompanyModel as Company,
  CaseStudyServiceModel as Service,
} from "@/app/models/CaseStudyV3";
import {
  adminRoute,
  ApiError,
  checkNameAndSlug,
  editable,
  idParam,
  readBody,
  refreshCaseStudies,
} from "@/app/lib/helper/case-study-api";

function checkCompany(doc: any) {
  checkNameAndSlug(doc);
  if (doc.isPublished && (!doc.card?.image || !doc.hero?.title)) {
    throw new ApiError(
      "Add a listing card image and a page title before showing this case study.",
    );
  }
}

async function findCompany(id: string) {
  const company = await Company.findById(id);
  if (!company) throw new ApiError("Case study not found.", 404);
  return company;
}

async function checkSlugFree(slug: string, id?: string) {
  if (await Company.exists({ slug, ...(id && { _id: { $ne: id } }) })) {
    throw new ApiError("That URL slug is already in use.", 409);
  }
}

export const GET = adminRoute(async (request) => {
  if (request.nextUrl.searchParams.has("id")) {
    return { company: await findCompany(idParam(request)) };
  }
  const sort = { index: 1, createdAt: 1 } as const;
  const [companies, services] = await Promise.all([
    Company.find().sort(sort).select("name slug industry isPublished card").lean(),
    Service.find()
      .sort(sort)
      .select("company name slug isPublished hasPage card")
      .lean(),
  ]);
  return { companies, services };
});

export const POST = adminRoute(async (request) => {
  const company = new Company(editable(await readBody(request)));
  checkCompany(company);
  await checkSlugFree(company.slug);
  const last = await Company.findOne().sort({ index: -1 }).select("index");
  company.index = (last?.index ?? 0) + 1;
  await company.save();
  refreshCaseStudies();
  return { message: "Case study created.", company };
});

export const PUT = adminRoute(async (request) => {
  const id = idParam(request);
  const company = await findCompany(id);
  company.set(editable(await readBody(request)));
  checkCompany(company);
  await checkSlugFree(company.slug, id);
  await company.save();
  refreshCaseStudies();
  return { message: "Case study saved.", company };
});

export const PATCH = adminRoute(async (request) => {
  const company = await findCompany(idParam(request));
  company.isPublished = (await readBody(request)).isPublished === true;
  checkCompany(company);
  await company.save();
  refreshCaseStudies();
  return {
    message: company.isPublished
      ? `${company.name} is now visible.`
      : `${company.name} is now hidden.`,
  };
});

export const DELETE = adminRoute(async (request) => {
  const id = idParam(request);
  const company = await findCompany(id);
  await Service.deleteMany({ company: id });
  const unlink = { $pull: { "otherCaseStudies.items": id } };
  await Promise.all([
    Company.updateMany({ "otherCaseStudies.items": id }, unlink),
    Service.updateMany({ "otherCaseStudies.items": id }, unlink),
  ]);
  await company.deleteOne();
  refreshCaseStudies();
  return { message: `${company.name} deleted.` };
});
