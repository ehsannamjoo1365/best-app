const json = (payload, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    const allowedOrigin = env.ALLOWED_ORIGIN;

    // Fail closed for browser-origin requests until an exact production/preview
    // origin is configured. Never reflect arbitrary origins or use "*".
    if (origin && (!allowedOrigin || origin !== allowedOrigin)) {
      return json({ error: "origin_not_allowed" }, 403);
    }

    const corsHeaders = origin
      ? {
          "access-control-allow-origin": allowedOrigin,
          "access-control-allow-methods": "GET, OPTIONS",
          "access-control-allow-headers": "content-type, authorization",
          "access-control-max-age": "600",
          vary: "Origin",
        }
      : {};

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json(
        {
          service: "social-connect-hub-api",
          mode: "scaffold",
          readyForMessaging: false,
          databaseBindingPresent: Boolean(env.DB),
          authenticationConfigured: false,
        },
        200,
        corsHeaders,
      );
    }

    return json({ error: "not_found" }, 404, corsHeaders);
  },
};
