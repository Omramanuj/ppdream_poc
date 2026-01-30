import Link from "next/link";
import { DashboardClient } from "./DashboardClient";

export default function DashboardPage() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: 48 }}>
      <Link
        href="/"
        style={{ color: "#818cf8", textDecoration: "underline", fontSize: 14, marginBottom: 24, display: "inline-block" }}
      >
        ← Home
      </Link>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Dashboard
      </h1>
      <p style={{ color: "#a1a1aa", marginBottom: 32 }}>
        Connect apps for the dummy user, then list accounts or call APIs via the{" "}
        <a
          href="https://pipedream.com/docs/connect/api-proxy"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#818cf8" }}
        >
          Connect API proxy
        </a>
        .
      </p>
      <DashboardClient />
    </main>
  );
}
