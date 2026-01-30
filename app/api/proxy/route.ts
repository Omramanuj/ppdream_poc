import { NextRequest, NextResponse } from "next/server";
import { getDummyExternalUserId } from "@/lib/dummy-user";
import { getPipedreamClient } from "@/lib/pipedream";

/**
 * Proxy a request to an upstream API on behalf of the dummy user (POC).
 * Body: { accountId, method, url, body?, headers? }
 * @see https://pipedream.com/docs/connect/api-proxy
 */
export async function POST(request: NextRequest) {
  try {
    const externalUserId = getDummyExternalUserId();
    const body = await request.json();
    const { accountId, method = "GET", url: upstreamUrl, body: upstreamBody, headers: upstreamHeaders } = body;

    if (!accountId || !upstreamUrl) {
      return NextResponse.json(
        { error: "accountId and url are required" },
        { status: 400 }
      );
    }

    const client = getPipedreamClient();

    if (method === "GET") {
      const resp = await client.proxy.get({
        externalUserId,
        accountId,
        url: upstreamUrl,
        headers: upstreamHeaders ?? {},
      });
      return NextResponse.json(resp);
    }

    if (method === "POST") {
      const resp = await client.proxy.post({
        externalUserId,
        accountId,
        url: upstreamUrl,
        body: upstreamBody ?? {},
        headers: upstreamHeaders ?? {},
      });
      return NextResponse.json(resp);
    }

    return NextResponse.json(
      { error: "Only GET and POST are supported in this POC" },
      { status: 400 }
    );
  } catch (err) {
    console.error("[proxy]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Proxy request failed" },
      { status: 500 }
    );
  }
}
