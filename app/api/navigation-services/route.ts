import { NextResponse } from "next/server";
import { getNavServices } from "@/app/lib/helper/get-nav-services";

/** Services shown in the website's menu bar, grouped and ordered as they are there. */
export async function GET() {
  try {
    const navigation = await getNavServices();
    const data = navigation.map(({ title, services }) => ({
      name: title,
      services: services.map((service) => service.title),
    }));
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Error fetching menu services:", error);
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
