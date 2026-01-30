import Link from "next/link";
import { UseAppClient } from "./UseAppClient";

export default function UseAppPage() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: 48 }}>
      <Link
        href="/dashboard"
        style={{ color: "#818cf8", textDecoration: "underline", fontSize: 14, marginBottom: 24, display: "inline-block" }}
      >
        ← Dashboard
      </Link>
      <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>
        Use connected app (API proxy)
      </h1>
      <p style={{ color: "#a1a1aa", marginBottom: 32 }}>
        Call Gmail or Notion API on behalf of the dummy user using their connected account ID.
      </p>
      <UseAppClient />
    </main>
  );
}
