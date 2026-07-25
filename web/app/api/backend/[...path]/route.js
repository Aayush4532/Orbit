import { NextResponse } from "next/server";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

async function forward(request, { params }) {
  if (!backendUrl)
    return NextResponse.json(
      { error: "Backend URL is not configured." },
      { status: 500 },
    );

  const { path } = await params;
  const url = new URL(`${backendUrl}/${path.join("/")}`);
  url.search = request.nextUrl.search;
  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  const cookie = request.headers.get("cookie");
  if (contentType) headers.set("content-type", contentType);
  if (cookie) headers.set("cookie", cookie);

  try {
    const response = await fetch(url, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method)
        ? undefined
        : await request.arrayBuffer(),
      cache: "no-store",
    });
    const result = new NextResponse(response.body, { status: response.status });
    result.headers.set(
      "content-type",
      response.headers.get("content-type") || "application/json",
    );
    return result;
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the Orbit service." },
      { status: 500 },
    );
  }
}

export const GET = forward;
export const POST = forward;
export const PUT = forward;
export const DELETE = forward;
