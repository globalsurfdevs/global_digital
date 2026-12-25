import { auth } from "@/auth";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import { draftMode } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

/** Lets a signed-in admin open hidden case studies. `?exit=1` turns it off again. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const draft = await draftMode();
  const redirectTo = (path: string) =>
    new NextResponse(null, { status: 307, headers: { Location: path } });

  if (searchParams.has("exit")) {
    draft.disable();
    return redirectTo(CASE_STUDY_V3_PATH);
  }

  const session = await auth();
  if ((session?.user as { role?: string } | undefined)?.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const path = searchParams.get("path") || "";
  if (!/^(\/[a-z0-9-]+){0,2}$/.test(path)) {
    return NextResponse.json({ error: "Invalid path." }, { status: 400 });
  }
  draft.enable();
  return redirectTo(`${CASE_STUDY_V3_PATH}${path}`);
}
