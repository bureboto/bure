import { NextRequest, NextResponse } from "next/server";

const DESIGN_HOSTS = ["design.bure.art", "www.design.bure.art"];
const DESIGN_PATHS = [
  "/home",
  "/about-me",
  "/project1",
  "/project2",
  "/project3",
  "/project4",
  "/project5",
  "/project6",
  "/project7",
  "/project8",
  "/project9",
  "/project11",
  "/project12",
  "/projects",
  "/robopets",
  "/elpulsodelasdivisas",
  "/pulso",
  "/reto",
];
const MAIN_HOSTS = ["bure.art", "www.bure.art"];
/** Paths that live on design.bure.art; the main domain redirects there. */
const MOVED_TO_DESIGN = ["/reto"];

export function proxy(request: NextRequest) {
  const hostname = request.headers.get("host") ?? "";
  const isDesignHost = DESIGN_HOSTS.some(
    (host) => hostname === host || hostname.startsWith(`${host}:`)
  );

  const { pathname } = request.nextUrl;

  if (!isDesignHost) {
    const isMainHost = MAIN_HOSTS.includes(hostname);
    if (isMainHost && MOVED_TO_DESIGN.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
      const url = request.nextUrl.clone();
      url.host = "design.bure.art";
      url.port = "";
      url.protocol = "https:";
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  if (pathname === "/project10" || pathname.startsWith("/project10/")) {
    return NextResponse.redirect(new URL("/projects/bando", request.url));
  }

  if (pathname === "/project13" || pathname.startsWith("/project13/")) {
    return NextResponse.redirect(new URL("/projects/INE", request.url));
  }

  if (!DESIGN_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
