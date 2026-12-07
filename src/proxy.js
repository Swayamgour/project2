import { NextResponse } from "next/server";

// Normalize legacy capitalized URLs (/About, /FeaturedSuccess) to lowercase canonical paths.
// Handled here with an exact-match check because redirects() in next.config is case-insensitive.
const CASE_FIXES = {
  "/About": "/about",
  "/FeaturedSuccess": "/featured-success",
  "/featuredsuccess": "/featured-success",
};

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const target = CASE_FIXES[pathname];

  if (target && pathname !== target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/About", "/FeaturedSuccess", "/featuredsuccess"],
};
