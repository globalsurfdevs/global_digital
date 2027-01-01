import { auth } from "@/auth";
import { CASE_STUDY_V3_TAG } from "@/app/const/caseStudyV3";
import connectDB from "@/lib/mongodb";
import mongoose from "mongoose";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export class ApiError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

/** Admin check, database connection and consistent error responses for the case study CMS. */
export const adminRoute =
  (handler: (request: NextRequest) => Promise<unknown>) =>
  async (request: NextRequest) => {
    const session = await auth();
    if ((session?.user as { role?: string } | undefined)?.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    try {
      await connectDB();
      return NextResponse.json(await handler(request));
    } catch (error) {
      if (error instanceof ApiError) {
        return NextResponse.json(
          { error: error.message },
          { status: error.status },
        );
      }
      if (error instanceof mongoose.Error.ValidationError) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      if ((error as { code?: number }).code === 11000) {
        return NextResponse.json(
          { error: "That URL slug is already in use." },
          { status: 409 },
        );
      }
      console.error("Case study CMS request failed:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 },
      );
    }
  };

export function requireId(value: unknown, label = "ID") {
  if (typeof value !== "string" || !mongoose.isObjectIdOrHexString(value)) {
    throw new ApiError(`A valid ${label} is required.`);
  }
  return value;
}

export const idParam = (request: NextRequest) =>
  requireId(request.nextUrl.searchParams.get("id"));

export async function readBody(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ApiError("Request body must be an object.");
  }
  return body as Record<string, any>;
}

/** Drops fields the client must not control. Unknown fields are dropped by the schema. */
export function editable(body: Record<string, any>) {
  const fields = { ...body };
  for (const key of ["_id", "__v", "createdAt", "updatedAt", "index", "company"]) {
    delete fields[key];
  }
  return fields;
}

export function checkNameAndSlug(doc: { name?: string; slug?: string }) {
  if (!doc.name?.trim()) throw new ApiError("Name is required.");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(doc.slug || "")) {
    throw new ApiError(
      "URL slug is required and can only use lowercase letters, numbers and hyphens.",
    );
  }
}

export const refreshCaseStudies = () => {
  revalidateTag(CASE_STUDY_V3_TAG);
  revalidatePath("/sitemap.xml");
};
