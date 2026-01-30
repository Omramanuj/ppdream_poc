import { NextResponse } from "next/server";
import { getDummyExternalUserId } from "@/lib/dummy-user";

/**
 * Returns the dummy external user ID used for Pipedream Connect in this POC.
 * @see https://pipedream.com/docs/connect/managed-auth/users
 */
export async function GET() {
  return NextResponse.json({
    externalUserId: getDummyExternalUserId(),
  });
}
