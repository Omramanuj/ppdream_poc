import { NextResponse } from "next/server";
import { getDummyExternalUserId } from "@/lib/dummy-user";
import { getPipedreamClient } from "@/lib/pipedream";

/**
 * Creates a short-lived Connect token for the dummy external user (POC).
 * @see https://pipedream.com/docs/connect/api-reference/create-connect-token
 * @see https://pipedream.com/docs/connect/managed-auth/tokens
 */
export async function POST() {
  try {
    const externalUserId = getDummyExternalUserId();
    const client = getPipedreamClient();
    const result = await client.tokens.create({
      externalUserId,
      // Allow requests from this origin when using token in browser
      allowedOrigins: [
        process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "",
        "http://localhost:3000",
      ].filter(Boolean),
    });

    return NextResponse.json({
      token: result.token,
      expiresAt: result.expiresAt,
      connectLinkUrl: result.connectLinkUrl,
    });
  } catch (err) {
    console.error("[connect-token]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create token" },
      { status: 500 }
    );
  }
}
