import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, message: "Invalid secret" }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const paths = Array.isArray(body.paths) && body.paths.length
    ? body.paths
    : ["/sitemap.xml", "/blog", "/rss.xml", "/llms.txt"];

  paths.forEach((p) => {
    if (typeof p === "string" && p.startsWith("/")) {
      revalidatePath(p);
    }
  });

  return NextResponse.json({ ok: true, revalidated: paths });
}
