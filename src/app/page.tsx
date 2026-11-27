import Link from "next/link";
import { Card } from "@/components/ui";

const endpoints = [
  { method: "POST", path: "/auth/register", desc: "Create account & hash password" },
  { method: "POST", path: "/auth/login", desc: "Issue HttpOnly Redis session cookie" },
  { method: "GET", path: "/auth/me", desc: "Fetch authenticated user profile" },
  { method: "GET", path: "/auth/sessions", desc: "List active multi-device sessions" },
  { method: "DELETE", path: "/auth/sessions/:id", desc: "Revoke a specific device session" },
  { method: "POST", path: "/auth/logout", desc: "Invalidate current Redis session" },
  { method: "POST", path: "/auth/logout-all", desc: "Terminate all active sessions" },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3 py-1 font-mono text-xs text-accent-text">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Stateful Redis Sessions · HttpOnly Cookies
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          ArkRealm Auth Reference UI
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          An open-source Next.js App Router frontend wired to{" "}
          <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-foreground">
            @arkrealm/auth-api-demo
          </code>
          . Test account registration, cookie-backed login, and multi-device session revocation.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/register"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Create Demo Account
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-elevated px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground"
          >
            Open Session Dashboard →
          </Link>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-elevated/60 px-5 py-3">
          <span className="text-xs font-medium text-foreground">
            Connected Backend Endpoints
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}
          </span>
        </div>
        <div className="divide-y divide-border">
          {endpoints.map((ep) => (
            <div
              key={`${ep.method}-${ep.path}`}
              className="flex flex-col justify-between gap-1 px-5 py-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3 font-mono text-xs">
                <span
                  className={`w-14 rounded px-1.5 py-0.5 text-center font-semibold ${
                    ep.method === "DELETE"
                      ? "bg-destructive/15 text-destructive"
                      : ep.method === "POST"
                        ? "bg-primary/15 text-accent-text"
                        : "bg-success-subtle text-success"
                  }`}
                >
                  {ep.method}
                </span>
                <span className="text-foreground">{ep.path}</span>
              </div>
              <span className="text-xs text-muted-foreground">{ep.desc}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
