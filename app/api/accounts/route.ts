import { NextRequest, NextResponse } from "next/server";
import { getDummyExternalUserId } from "@/lib/dummy-user";
import { getPipedreamClient } from "@/lib/pipedream";

/**
 * Lists connected accounts for the dummy external user (POC).
 * Optional query: app=gmail|notion
 * @see https://pipedream.com/docs/connect/api-reference/list-accounts
 */
export async function GET(request: NextRequest) {
  try {
    const externalUserId = getDummyExternalUserId();
    const app = request.nextUrl.searchParams.get("app") ?? undefined;

    const client = getPipedreamClient();
    const page = await client.accounts.list({
      externalUserId,
      app,
    });

    return NextResponse.json({ data: page.data });
  } catch (err) {
    console.error("[accounts]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list accounts" },
      { status: 500 }
    );
  }
}
