import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Service from "@/app/models/Service";
import SubService from "@/app/models/SubService";
import { getNavServices } from "@/app/lib/helper/get-nav-services";

type LinkedItem = { link?: string; page?: unknown };
type ServiceItem = { slug: string; fifthSection?: { items?: LinkedItem[] } };
type SubServiceItem = { _id: unknown; name: string; slug: string };

/** Last part of a link: "/local-seo-services-dubai/" gives "local-seo-services-dubai". */
const slugOf = (link = "") =>
  link.trim().split(/[?#]/)[0].split("/").filter(Boolean).pop();

/**
 * Services shown in the website's menu bar, grouped and ordered as they are
 * there. Sub-services have no parent field, so each goes under the first
 * service whose page links to it.
 */
export async function GET() {
  try {
    await connectDB();
    const [navigation, document, subServices] = await Promise.all([
      getNavServices(),
      Service.findOne(
        {},
        { "items.slug": 1, "items.fifthSection.items.link": 1, "items.fifthSection.items.page": 1 },
      ).lean<{ items?: ServiceItem[] } | null>(),
      SubService.find({}, { name: 1, slug: 1 }).sort({ name: 1 }).lean<SubServiceItem[]>(),
    ]);

    const remaining = new Set(subServices);
    const takeSubServices = (serviceSlug: string) => {
      const service = document?.items?.find(({ slug }) => slug === serviceSlug);
      const links = service?.fifthSection?.items || [];
      const found = [...remaining].filter(({ _id, slug }) =>
        links.some(({ link, page }) => (page ? String(page) === String(_id) : slugOf(link) === slug)),
      );
      found.forEach((item) => remaining.delete(item));
      return found.map(({ name }) => name);
    };

    const data = navigation.map(({ title, services }) => ({
      name: title,
      services: services.map((service) => ({
        name: service.title,
        subServices: takeSubServices(service.slug),
      })),
    }));
    return NextResponse.json({
      data,
      otherSubServices: [...remaining].map(({ name }) => name),
    });
  } catch (error) {
    console.error("Error fetching menu services:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
