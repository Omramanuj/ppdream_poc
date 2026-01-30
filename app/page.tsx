import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 480, margin: "0 auto", padding: 48 }}>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Pipedream Connect POC
      </h1>
      <p style={{ color: "#a1a1aa", marginBottom: 24 }}>
        This POC uses a <strong>dummy external user ID</strong> for Pipedream
        Connect. Connect Gmail & Notion in the dashboard, then use the API
        proxy to call their APIs.
      </p>
      <Link
        href="/dashboard"
        style={{
          display: "inline-block",
          padding: "12px 20px",
          borderRadius: 8,
          background: "#6366f1",
          color: "#fff",
          fontWeight: 500,
          textDecoration: "none",
        }}
      >
        Go to Dashboard →
      </Link>
      <p style={{ marginTop: 24, fontSize: 14, color: "#71717a" }}>
        See{" "}
        <a
          href="https://pipedream.com/docs/connect/managed-auth/quickstart"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#818cf8" }}
        >
          Pipedream Managed Auth Quickstart
        </a>{" "}
        for the full flow.
      </p>
    </main>
  );
}
