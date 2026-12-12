// Serves the static pages and maps the root to index.html.
// html_handling is "none" so /privacy.html and the other .html URLs the app
// links to answer 200 instead of redirecting to an extensionless path.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }
    return env.ASSETS.fetch(request);
  },
};
