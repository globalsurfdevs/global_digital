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
  requireId,
} from "@/app/lib/helper/case-study-api";

function checkService(doc: any) {
  checkNameAndSlug(doc);
  if (doc.isPublished && !doc.card?.image) {
    throw new ApiError("Add a card image before showing this service.");
  }
  if (doc.hasPage && !doc.hero?.title) {
    throw new ApiError("Add a page title before turning on the detail page.");
  }
  const { videoType, youtubeUrl } = doc.testimonial || {};
  if (videoType === "youtube" && youtubeUrl && !YOUTUBE_LINK.test(youtubeUrl)) {
    throw new ApiError("Enter a valid YouTube link for the testimonial video.");
  }
}

const YOUTUBE_LINK =
  /^https?:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[\w-]{11}/;

async function findService(id: string) {
  const service = await Service.findById(id);
  if (!service) throw new ApiError("Service page not found.", 404);
  return service;
}

async function checkSlugFree(company: unknown, slug: string, id?: string) {
  if (
    await Service.exists({ company, slug, ...(id && { _id: { $ne: id } }) })
  ) {
    throw new ApiError("This company already has a service with that slug.", 409);
  }
}

export const GET = adminRoute(async (request) => ({
  service: await findService(idParam(request)),
}));

export const POST = adminRoute(async (request) => {
  const body = await readBody(request);
  const company = requireId(body.company, "company");
  if (!(await Company.exists({ _id: company }))) {
    throw new ApiError("Case study not found.", 404);
  }
  const service = new Service({ ...editable(body), company });
  checkService(service);
  await checkSlugFree(company, service.slug);
  const last = await Service.findOne({ company }).sort({ index: -1 }).select("index");
  service.index = (last?.index ?? 0) + 1;
  await service.save();
  refreshCaseStudies();
  return { message: "Service page created.", service };
});

export const PUT = adminRoute(async (request) => {
  const id = idParam(request);
  const service = await findService(id);
  service.set(editable(await readBody(request)));
  checkService(service);
  await checkSlugFree(service.company, service.slug, id);
  await service.save();
  refreshCaseStudies();
  return { message: "Service page saved.", service };
});

export const PATCH = adminRoute(async (request) => {
  const service = await findService(idParam(request));
  service.isPublished = (await readBody(request)).isPublished === true;
  checkService(service);
  await service.save();
  refreshCaseStudies();
  return {
    message: service.isPublished
      ? `${service.name} is now visible.`
      : `${service.name} is now hidden.`,
  };
});

export const DELETE = adminRoute(async (request) => {
  const service = await findService(idParam(request));
  await service.deleteOne();
  refreshCaseStudies();
  return { message: `${service.name} deleted.` };
});
