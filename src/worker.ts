import { handle } from "@astrojs/cloudflare/handler";
import { serveHeroVideo } from "./lib/media/hero-video";
import { legacyDestination } from "./lib/seo/legacy-redirects";

export { PartyVoteCounter } from "./lib/voting/party-vote-counter";

export default {
  fetch(request: Request, env: Env, context: ExecutionContext) {
    const url = new URL(request.url);
    const path = url.pathname;
    // Handle old links with or without the trailing slash before Astro routing.
    if (request.method === "GET" || request.method === "HEAD") {
      const destination = legacyDestination(url);
      if (destination)
        return new Response(null, {
          status: 301,
          headers: { Location: destination },
        });
    }
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      (path === "/videos/homepage-hero-dissolve.mp4" ||
        path === "/videos/homepage-hero-mobile-dissolve.mp4")
    ) {
      return serveHeroVideo(request, (assetRequest) =>
        env.ASSETS.fetch(assetRequest.url, {
          method: assetRequest.method,
          headers: [...assetRequest.headers],
        }),
      );
    }
    return handle(request, env, context);
  },
};
