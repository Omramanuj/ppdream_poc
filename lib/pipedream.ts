import { PipedreamClient } from "@pipedream/sdk";

/**
 * Server-side Pipedream Connect client.
 * Used for: creating connect tokens, listing accounts, API proxy.
 * @see https://pipedream.com/docs/connect/managed-auth/quickstart
 * @see https://pipedream.com/docs/connect/api-reference/authentication
 */
export function getPipedreamClient(): PipedreamClient {
  const clientId = process.env.PIPEDREAM_CLIENT_ID;
  const clientSecret = process.env.PIPEDREAM_CLIENT_SECRET;
  const projectId = process.env.PIPEDREAM_PROJECT_ID;
  const projectEnvironment = (process.env.PIPEDREAM_ENVIRONMENT || "development") as "development" | "production";

  if (!clientId || !clientSecret || !projectId) {
    throw new Error(
      "Missing Pipedream env: PIPEDREAM_CLIENT_ID, PIPEDREAM_CLIENT_SECRET, PIPEDREAM_PROJECT_ID"
    );
  }

  return new PipedreamClient({
    clientId,
    clientSecret,
    projectId,
    projectEnvironment,
  });
}
