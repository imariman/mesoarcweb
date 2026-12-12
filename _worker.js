// Serves static pages from ./dist while keeping .html legal URLs returning 200
// (html_handling: "none") and mapping / and locale roots (/tr/, etc.) to index.html.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }
    if (url.pathname.endsWith("/")) {
      return env.ASSETS.fetch(
        new Request(new URL(`${url.pathname}index.html`, url), request),
      );
    }
    if (/^\/[a-z]{2}(?:-[A-Za-z0-9]+)?$/.test(url.pathname)) {
      const dest = new URL(`${url.pathname}/${url.search}`, url);
      return Response.redirect(dest.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
