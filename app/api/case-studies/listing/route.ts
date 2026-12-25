import { CaseStudyListingModel as Listing } from "@/app/models/CaseStudyV3";
import {
  adminRoute,
  ApiError,
  readBody,
  refreshCaseStudies,
} from "@/app/lib/helper/case-study-api";

export const GET = adminRoute(async () => ({
  listing: (await Listing.findOne({ key: "main" }).lean()) || {},
}));

export const PUT = adminRoute(async (request) => {
  const { title, description, seo } = await readBody(request);
  if (!title?.trim()) throw new ApiError("Heading is required.");
  const listing = await Listing.findOneAndUpdate(
    { key: "main" },
    { $set: { title, description, seo } },
    { new: true, upsert: true, runValidators: true },
  );
  refreshCaseStudies();
  return { message: "Listing page saved.", listing };
});
