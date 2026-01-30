"use client";

import { useCallback, useEffect, useState } from "react";

type Account = { id: string; app?: { name_slug?: string; name?: string } };

export function UseAppClient() {
  const [externalUserId, setExternalUserId] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/me")
      .then((res) => res.json())
      .then((data) => setExternalUserId(data.externalUserId ?? null))
      .catch(() => setExternalUserId(null));
  }, []);

  const fetchAccounts = useCallback(async () => {
    const uid = externalUserId;
    if (!uid) return;
    try {
      const res = await fetch(
        `/api/accounts?external_user_id=${encodeURIComponent(uid)}`
      );
      if (!res.ok) return;
      const data = await res.json();
      setAccounts(data.data ?? []);
      if (data.data?.length && !selectedAccountId) {
        setSelectedAccountId(data.data[0].id);
      }
    } catch {
      // ignore
    }
  }, [externalUserId, selectedAccountId]);

  useEffect(() => {
    if (externalUserId) fetchAccounts();
  }, [externalUserId, fetchAccounts]);

  async function callGmailListMessages() {
    if (!selectedAccountId) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountId: selectedAccountId,
          method: "GET",
          url: "https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5",
        }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e) {
      setResult(String(e));
    } finally {
      setLoading(false);
    }
  }

  async function callNotionSearch() {
    if (!selectedAccountId) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/proxy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accountId: selectedAccountId,
          method: "POST",
          url: "https://api.notion.com/v1/search",
          body: { page_size: 5 },
        }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e) {
      setResult(String(e));
    } finally {
      setLoading(false);
    }
  }

  if (externalUserId === null) {
    return <p style={{ color: "#a1a1aa" }}>Loading…</p>;
  }

  const gmailAccount = accounts.find((a) => a.app?.name_slug === "gmail");
  const notionAccount = accounts.find((a) => a.app?.name_slug === "notion");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Select account
        </h2>
        <select
          value={selectedAccountId}
          onChange={(e) => setSelectedAccountId(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #27272a",
            background: "#18181b",
            color: "#fafafa",
            minWidth: 280,
          }}
        >
          <option value="">— Select —</option>
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              {acc.app?.name ?? acc.app?.name_slug} ({acc.id.slice(0, 12)}…)
            </option>
          ))}
        </select>
      </section>

      <section>
        <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Sample API calls (Connect proxy)
        </h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={callGmailListMessages}
            disabled={loading || !gmailAccount}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              background: gmailAccount ? "#6366f1" : "#3f3f46",
              color: "#fff",
              border: "none",
              cursor: loading || !gmailAccount ? "not-allowed" : "pointer",
            }}
          >
            Gmail: list 5 messages
          </button>
          <button
            type="button"
            onClick={callNotionSearch}
            disabled={loading || !notionAccount}
            style={{
              padding: "10px 16px",
              borderRadius: 8,
              background: notionAccount ? "#6366f1" : "#3f3f46",
              color: "#fff",
              border: "none",
              cursor: loading || !notionAccount ? "not-allowed" : "pointer",
            }}
          >
            Notion: search (5 results)
          </button>
        </div>
        <p style={{ fontSize: 12, color: "#71717a", marginTop: 8 }}>
          Connect Gmail or Notion on the dashboard if the buttons are disabled.
        </p>
      </section>

      {result !== null && (
        <section>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
            Response
          </h2>
          <pre
            style={{
              background: "#18181b",
              border: "1px solid #27272a",
              borderRadius: 8,
              padding: 16,
              overflow: "auto",
              fontSize: 12,
              maxHeight: 360,
            }}
          >
            {result}
          </pre>
        </section>
      )}
    </div>
  );
}
