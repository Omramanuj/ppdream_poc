# Pipedream Connect POC (Next.js)

End-to-end proof of concept for **Pipedream Connect** using a **dummy external user ID**: connect Gmail and Notion via the [Pipedream Connect](https://pipedream.com/docs/connect) Managed Auth flow and [Connect API Proxy](https://pipedream.com/docs/connect/api-proxy).

## What this POC does

1. **Dummy external user ID** – Uses a fixed id (default `user_demo_poc`, or `DUMMY_EXTERNAL_USER_ID` in env). No auth or sign-in; Pipedream Connect is scoped to this id. See [Pipedream Users](https://pipedream.com/docs/connect/managed-auth/users).
2. **Connect tokens** – Backend creates short-lived [Connect tokens](https://pipedream.com/docs/connect/managed-auth/tokens) for that user via [Create Connect token](https://pipedream.com/docs/connect/api-reference/create-connect-token).
3. **Connect apps** – User connects Gmail and Notion via the [Pipedream SDK](https://pipedream.com/docs/connect/managed-auth/quickstart#use-the-pipedream-sdk-in-your-frontend) popup; connections are tied to the dummy external user ID.
4. **Use connected apps** – List [connected accounts](https://pipedream.com/docs/connect/api-reference/list-accounts) and call Gmail/Notion APIs on behalf of that user via the [Connect API Proxy](https://pipedream.com/docs/connect/api-proxy).

## Prerequisites

- [Pipedream account](https://pipedream.com/auth/signup)
- A **Connect project** and **OAuth client** (see [Managed Auth Quickstart](https://pipedream.com/docs/connect/managed-auth/quickstart))

## Pipedream setup (from [Managed Auth Quickstart](https://pipedream.com/docs/connect/managed-auth/quickstart))

1. **Create a project** – [pipedream.com/projects](https://pipedream.com/projects) → Settings → copy **Project ID** (`proj_...`).
2. **Create an OAuth client** – [API settings](https://pipedream.com/settings/api) → new OAuth client → copy **Client ID** and **Client secret**.
3. **Environment** – Use `development` while testing; switch to `production` when ready.

## Local setup

```bash
cp .env.example .env
# Edit .env and set:
#   PIPEDREAM_CLIENT_ID=
#   PIPEDREAM_CLIENT_SECRET=
#   PIPEDREAM_PROJECT_ID=
#   PIPEDREAM_ENVIRONMENT=development
# Optional: DUMMY_EXTERNAL_USER_ID=user_demo_poc

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → **Go to Dashboard** → Connect Gmail/Notion.

## Flow

1. **Home** – Click **Go to Dashboard**. No sign-in; the app uses a dummy external user ID.
2. **Dashboard** – Click “Connect Gmail” or “Connect Notion”. A Pipedream popup opens; complete OAuth. The connection is stored in Pipedream and associated with the dummy user ID.
3. **Connected accounts** – “Refresh” lists accounts for that user ([List accounts](https://pipedream.com/docs/connect/api-reference/list-accounts)).
4. **Use app** – On “Use app”, select a connected account and run sample calls (Gmail list messages, Notion search) via `POST /api/proxy` ([Connect API Proxy](https://pipedream.com/docs/connect/api-proxy)).

## API routes

| Route | Method | Purpose |
|-------|--------|--------|
| `/api/me` | GET | Returns `{ externalUserId }` (dummy id for POC). |
| `/api/connect-token` | POST | Create short-lived Connect token for the dummy user (no body). |
| `/api/accounts` | GET | List connected accounts for the dummy user; optional `?app=gmail` or `?app=notion`. |
| `/api/proxy` | POST | Proxy a request on behalf of the dummy user. Body: `{ accountId, method, url, body?, headers? }`. |

## References (Pipedream docs)

- [Connect Overview](https://pipedream.com/docs/connect)
- [Managed Auth Quickstart](https://pipedream.com/docs/connect/managed-auth/quickstart)
- [Users](https://pipedream.com/docs/connect/managed-auth/users)
- [Connect Tokens](https://pipedream.com/docs/connect/managed-auth/tokens)
- [Create Connect token API](https://pipedream.com/docs/connect/api-reference/create-connect-token)
- [List accounts API](https://pipedream.com/docs/connect/api-reference/list-accounts)
- [Connect API Proxy](https://pipedream.com/docs/connect/api-proxy)
