import { NextRequest, NextResponse } from "next/server";

const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL ?? "http://api.local:4000";
const PROJECT_SERVICE_URL =
  process.env.PROJECT_SERVICE_URL ?? "http://api.local:4001";

async function getInternalToken(request: NextRequest): Promise<string> {
  const cookie = request.headers.get("cookie");
  if (!cookie) {
    throw new Error("Missing authentication cookie");
  }

  const tenantHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");

  const response = await fetch(`${AUTH_SERVICE_URL}/api/v1/internal/token`, {
    method: "POST",
    headers: {
      Cookie: cookie,
      ...(tenantHost ? { "x-forwarded-host": tenantHost } : {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Internal token exchange failed: ${response.status}`);
  }

  const data = await response.json();
  if (!data.access_token) {
    throw new Error("Missing access_token in internal token response");
  }

  return data.access_token as string;
}

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  console.log("proxy  go");
  try {
    const { path } = await context.params;
    const token = await getInternalToken(request);

    const targetPath = path.join("/");
    const search = request.nextUrl.search; // includes leading "?" if present
    const targetUrl = `${PROJECT_SERVICE_URL}/${targetPath}${search}`;

    const headers = new Headers();
    headers.set("Authorization", `Bearer ${token}`);

    const tenantHost =
      request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    if (tenantHost) {
      headers.set("x-forwarded-host", tenantHost);
    }

    // Preserve Content-Type (including multipart boundary for file uploads).
    const contentType = request.headers.get("content-type");
    if (contentType) {
      headers.set("Content-Type", contentType);
    }

    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    const body = hasBody ? await request.arrayBuffer() : undefined;

    const upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    const responseBody = await upstreamResponse.arrayBuffer();
    const responseHeaders = new Headers();
    const upstreamContentType = upstreamResponse.headers.get("content-type");
    if (upstreamContentType) {
      responseHeaders.set("Content-Type", upstreamContentType);
    }

    return new NextResponse(responseBody, {
      status: upstreamResponse.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Go service proxy error:", error);
    return NextResponse.json(
      { error: "Unable to authenticate or forward request to Go service" },
      { status: 401 },
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
