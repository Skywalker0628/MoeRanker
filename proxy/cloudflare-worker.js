/**
 * Minimal Bangumi character image reverse proxy for Cloudflare Workers.
 * Only allows `/v0/characters/<id>/image` requests to prevent open-proxy abuse.
 */
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const reqUrl = new URL(request.url);
    if (!/^\/v0\/characters\/\d+\/image$/.test(reqUrl.pathname)) {
      return new Response("Not Found", { status: 404 });
    }

    const targetUrl = `https://api.bgm.tv${reqUrl.pathname}${reqUrl.search}`;
    const upstreamResp = await fetch(targetUrl, {
      method: request.method,
      redirect: "follow",
      headers: {
        "User-Agent": "MoeRanker-ImageProxy/1.0",
        "Accept": "image/*,*/*;q=0.8",
      },
    });

    if (!upstreamResp.ok) {
      return new Response("Upstream Error", { status: upstreamResp.status });
    }

    const headers = new Headers();
    headers.set("Content-Type", upstreamResp.headers.get("Content-Type") || "image/jpeg");
    headers.set("Cache-Control", "public, max-age=86400");
    headers.set("Access-Control-Allow-Origin", "*");

    return new Response(upstreamResp.body, {
      status: 200,
      headers,
    });
  },
};
