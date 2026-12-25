import {
  CaseStudyCompanyModel as Company,
  CaseStudyServiceModel as Service,
} from "@/app/models/CaseStudyV3";
import {
  adminRoute,
  ApiError,
  readBody,
  refreshCaseStudies,
  requireId,
} from "@/app/lib/helper/case-study-api";

/** Saves the order of all companies, or of one company's services when `company` is given. */
export const POST = adminRoute(async (request) => {
  const { ids, company } = await readBody(request);
  if (!Array.isArray(ids)) throw new ApiError("A valid order is required.");
  ids.forEach((id) => requireId(id));

  const Model = company ? Service : Company;
  const scope = company ? { company: requireId(company, "company") } : {};
  const matching = await Model.countDocuments({ ...scope, _id: { $in: ids } });
  const total = await Model.countDocuments(scope);
  if (new Set(ids).size !== ids.length || matching !== total || ids.length !== total) {
    throw new ApiError("The list changed. Reload the page and try again.", 409);
  }

  if (ids.length > 0) {
    await Model.bulkWrite(
      ids.map((id: string, position: number) => ({
        updateOne: { filter: { _id: id }, update: { $set: { index: position + 1 } } },
      })) as any,
    );
  }
  refreshCaseStudies();
  return { message: "Order saved." };
});
