
const backendUrl =
  process.env.NEST_API_URL ||
  process.env.NEXT_PUBLIC_NEST_API_URL ||
  "http://localhost:3001";

async function forwardRequest(request, context) {
  try {
    const { path = [] } = await context.params;
    const endpoint = path.map(encodeURIComponent).join("/");
    const targetUrl = `${backendUrl}/api/auth/${endpoint}`;

    const headers = new Headers();

    const contentType = request.headers.get("content-type");
    if (contentType) headers.set("Content-Type", contentType);

    // Forward the Vercel-side session cookie to NestJS.
    const cookie = request.headers.get("cookie");
    if (cookie) headers.set("Cookie", cookie);

    const options = {
      method: request.method,
      headers,
      cache: "no-store",
    };

    if (!["GET", "HEAD"].includes(request.method)) {
      options.body = await request.arrayBuffer();
    }

    const backendResponse = await fetch(targetUrl, options);
    const responseBody = await backendResponse.arrayBuffer();

    const responseHeaders = new Headers({
      "Content-Type":
        backendResponse.headers.get("content-type") ||
        "application/json",
    });

    // Forward NestJS's Set-Cookie header to the browser.
    const setCookie = backendResponse.headers.get("set-cookie");
    if (setCookie) {
      responseHeaders.set("Set-Cookie", setCookie);
    }

    return new Response(responseBody, {
      status: backendResponse.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Auth API proxy error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to connect to the authentication server.",
      },
      { status: 502 }
    );
  }
}

export async function GET(request, context) {
  return forwardRequest(request, context);
}

export async function POST(request, context) {
  return forwardRequest(request, context);
}

export async function PATCH(request, context) {
  return forwardRequest(request, context);
}
