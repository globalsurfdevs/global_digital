import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/verifyAdmin";
import InstagramConnection from "@/app/models/InstagramConnection";
import {
  fetchConnectionPosts,
  type StoredConnection,
} from "@/app/lib/integrations/instagram/getInstagramFeed";

// Admin-only: the newest posts for the post picker (cached for an hour).
export async function GET(req: NextRequest) {
  if (!(await verifyAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const portfolioId = new URL(req.url).searchParams.get("portfolioId");
  if (!portfolioId || !mongoose.Types.ObjectId.isValid(portfolioId)) {
    return NextResponse.json({ error: "Invalid portfolio id" }, { status: 400 });
  }

  await connectDB();
  const connection = await InstagramConnection.findOne({
    portfolio: portfolioId,
  }).lean<StoredConnection>();
  if (!connection) {
    return NextResponse.json({ error: "Not connected" }, { status: 404 });
  }

  try {
    const posts = await fetchConnectionPosts(connection, portfolioId);
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Instagram post list failed:", error);
    // The reason comes from Meta or our own config check and never contains a
    // token, so it's safe to show an admin. Production strips console output,
    // so this is the only place the cause becomes visible there.
    const reason = error instanceof Error ? error.message : "unknown error";
    return NextResponse.json(
      { error: `Could not load posts from Instagram. (${reason})` },
      { status: 502 },
    );
  }
}
