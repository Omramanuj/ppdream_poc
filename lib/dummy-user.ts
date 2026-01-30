/**
 * Dummy external user ID for Pipedream Connect (POC only).
 * In production you would use a real user id from your auth (e.g. OAuth sub).
 * @see https://pipedream.com/docs/connect/managed-auth/users
 * @see https://pipedream.com/docs/connect/api-reference/create-connect-token
 */
export const DUMMY_EXTERNAL_USER_ID =
  process.env.DUMMY_EXTERNAL_USER_ID ?? "user_demo_poc";

export function getDummyExternalUserId(): string {
  return DUMMY_EXTERNAL_USER_ID;
}
