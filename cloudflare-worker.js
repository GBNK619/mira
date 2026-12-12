/*
 * Proxy Mira untuk freeapi.site
 *
 * Browser di iPhone tidak bisa memanggil freeapi.site secara langsung karena
 * server tersebut tidak mengirim izin CORS. Worker kecil ini menerima
 * permintaan dari aplikasi Mira, meneruskannya ke freeapi.site, lalu
 * menambahkan header CORS pada jawabannya.
 *
 * API key tidak ditulis di file ini dan tidak dicatat di log. Key hanya
 * diteruskan dari aplikasi Mira di HP Gideon melalui Worker miliknya sendiri
 * menuju freeapi.site. Jangan membagikan URL Worker bersama API key kepada
 * orang lain, karena kombinasi itu bisa dipakai untuk menghabiskan kuota.
 */

const UPSTREAM_ORIGIN = "https://freeapi.site";

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "*";

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function jsonResponse(request, status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(request),
      });
    }

    if (request.method !== "POST") {
      return jsonResponse(request, 405, {
        error: {
          message: "Method not allowed. Use POST.",
          type: "method_not_allowed",
        },
      });
    }

    const incomingUrl = new URL(request.url);

    if (
      incomingUrl.pathname !== "/v1" &&
      !incomingUrl.pathname.startsWith("/v1/")
    ) {
      return jsonResponse(request, 404, {
        error: {
          message: "Not found. Use a /v1/* path.",
          type: "not_found",
        },
      });
    }

    const upstreamUrl = new URL(
      incomingUrl.pathname + incomingUrl.search,
      UPSTREAM_ORIGIN,
    );

    const headers = new Headers();
    const authorization = request.headers.get("Authorization");
    const contentType = request.headers.get("Content-Type");

    if (authorization) headers.set("Authorization", authorization);
    if (contentType) headers.set("Content-Type", contentType);
    headers.set("Accept", "application/json");

    const body = await request.arrayBuffer();

    let upstreamResponse;
    try {
      upstreamResponse = await fetch(upstreamUrl, {
        method: "POST",
        headers,
        body: body.byteLength > 0 ? body : undefined,
        redirect: "manual",
      });
    } catch {
      return jsonResponse(request, 502, {
        error: {
          message: "Could not reach freeapi.site.",
          type: "upstream_unavailable",
        },
      });
    }

    const responseHeaders = new Headers(corsHeaders(request));
    const upstreamContentType = upstreamResponse.headers.get("Content-Type");
    if (upstreamContentType) {
      responseHeaders.set("Content-Type", upstreamContentType);
    }

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  },
};
