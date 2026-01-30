"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { PipedreamClient } from "@pipedream/sdk/browser";

const CONNECT_APPS = [
  { app: "gmail", label: "Gmail" },
  { app: "notion", label: "Notion" },
] as const;

type Account = {
  id: string;
  name?: string;
  app?: { name_slug?: string; name?: string };
};

export function DashboardClient() {
  const [externalUserId, setExternalUserId] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectStatus, setConnectStatus] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch("/api/me")
      .then((res) => res.json())
      .then((data) => setExternalUserId(data.externalUserId ?? null))
      .catch(() => setExternalUserId(null));
  }, []);

  const fetchAccounts = useCallback(async () => {
    const uid = externalUserId;
    if (!uid) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/accounts?external_user_id=${encodeURIComponent(uid)}`
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || res.statusText);
      }
      const data = await res.json();
      setAccounts(data.data ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load accounts");
    } finally {
      setLoading(false);
    }
  }, [externalUserId]);

  useEffect(() => {
    if (externalUserId) fetchAccounts();
  }, [externalUserId, fetchAccounts]);

  function connectAccount(app: string) {
    const uid = externalUserId;
    if (!uid) {
      setError("External user ID not loaded.");
      return;
    }

    setConnectStatus((s) => ({ ...s, [app]: "opening..." }));

    const client = new PipedreamClient({
      projectEnvironment: (process.env.NEXT_PUBLIC_PIPEDREAM_ENVIRONMENT as "development" | "production") || "development",
      externalUserId: uid,
      tokenCallback: async () => {
        const res = await fetch("/api/connect-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || "Failed to get Connect token");
        }
        const data = await res.json();
        // SDK expects { token, expiresAt } (see ConnectTokenProvider)
        return { token: data.token, expiresAt: data.expiresAt };
      },
    });

    client.connectAccount({
      app,
      onSuccess: (account: { id?: string }) => {
        setConnectStatus((s) => ({ ...s, [app]: `Connected: ${account?.id ?? "ok"}` }));
        fetchAccounts();
      },
      onError: (err: Error) => {
        setConnectStatus((s) => ({ ...s, [app]: `Error: ${err.message}` }));
        setError(err.message);
      },
    });
  }

  if (externalUserId === null) {
    return <p style={{ color: "#a1a1aa" }}>Loading…</p>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          External user ID (dummy, POC)
        </h2>
        <code style={{ background: "#27272a", padding: "6px 10px", borderRadius: 6, fontSize: 14 }}>
          {externalUserId}
        </code>
      </section>

      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Connect apps
        </h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {CONNECT_APPS.map(({ app, label }) => (
            <div key={app}>
              <button
                type="button"
                onClick={() => connectAccount(app)}
                style={{
                  padding: "10px 16px",
                  borderRadius: 8,
                  background: "#6366f1",
                  color: "#fff",
                  border: "none",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Connect {label}
              </button>
              {connectStatus[app] && (
                <span style={{ marginLeft: 8, fontSize: 12, color: "#a1a1aa" }}>
                  {connectStatus[app]}
                </span>
              )}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: "#71717a", marginTop: 8 }}>
          A Pipedream popup will open to authorize. Allow popups if blocked.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Connected accounts
        </h2>
        <button
          type="button"
          onClick={fetchAccounts}
          disabled={loading}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #3f3f46",
            background: "transparent",
            color: "#fafafa",
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: 12,
          }}
        >
          {loading ? "Loading…" : "Refresh"}
        </button>
        {error && (
          <p style={{ color: "#f87171", fontSize: 14, marginBottom: 8 }}>{error}</p>
        )}
        {accounts.length === 0 && !loading && (
          <p style={{ color: "#71717a", fontSize: 14 }}>No connected accounts yet.</p>
        )}
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {accounts.map((acc) => (
            <li
              key={acc.id}
              style={{
                padding: "12px 16px",
                background: "#18181b",
                borderRadius: 8,
                marginBottom: 8,
                border: "1px solid #27272a",
              }}
            >
              <strong>{acc.app?.name ?? acc.app?.name_slug ?? "App"}</strong>
              {acc.name && ` · ${acc.name}`}
              <br />
              <code style={{ fontSize: 12, color: "#71717a" }}>{acc.id}</code>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Use connected apps (API proxy)
        </h2>
        <p style={{ fontSize: 14, color: "#a1a1aa", marginBottom: 12 }}>
          After connecting Gmail or Notion, call their APIs on behalf of this user via{" "}
          <code style={{ background: "#27272a", padding: "2px 6px", borderRadius: 4 }}>POST /api/proxy</code>.
        </p>
        <Link
          href="/dashboard/use-app"
          style={{ color: "#818cf8", textDecoration: "underline", fontSize: 14 }}
        >
          Open “Use app” demo →
        </Link>
      </section>
    </div>
  );
}
