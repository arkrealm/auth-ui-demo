"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Alert, Button, Card } from "@/components/ui";
import { ApiError, authApi, type SessionInfo, type User } from "@/lib/api";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchSessionState() {
      try {
        const [meData, sessionList] = await Promise.all([
          authApi.me(),
          authApi.getSessions(),
        ]);
        if (!active) return;
        setUser(meData);
        setSessions(sessionList);
      } catch (err) {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/login");
          return;
        }
        setFeedback({
          type: "error",
          text:
            err instanceof Error
              ? err.message
              : "Failed to load session state.",
        });
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchSessionState();

    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    if (!feedback || feedback.type !== "success") return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function handleLogout() {
    setActionLoading("logout");
    setFeedback(null);
    try {
      await authApi.logout();
      window.location.replace("/login");
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Logout failed.",
      });
      setActionLoading(null);
    }
  }

  async function handleLogoutAll() {
    setActionLoading("logout-all");
    setFeedback(null);
    try {
      const res = await authApi.logoutAll();
      setSessions((prev) => prev.filter((s) => s.current));
      setFeedback({
        type: "success",
        text:
          res.success ??
          `Logged out from ${res.revokedCount ?? 0} other device(s).`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error ? err.message : "Failed to revoke all sessions.",
      });
    } finally {
      setActionLoading(null);
    }
  }

  async function handleRevoke(sessionId: string) {
    setActionLoading(sessionId);
    setFeedback(null);
    try {
      await authApi.revokeSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
      setFeedback({
        type: "success",
        text: `Revoked session ${sessionId.slice(0, 8)}…`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not revoke session.",
      });
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-28 animate-pulse rounded-xl border border-border bg-card" />
        <div className="h-48 animate-pulse rounded-xl border border-border bg-card" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="space-y-6">
      {feedback && <Alert variant={feedback.type}>{feedback.text}</Alert>}

      <Card className="p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="font-mono text-xs text-success">
                Authenticated Session
              </span>
            </div>
            <h1 className="text-xl font-semibold text-foreground">
              {user.email}
            </h1>
            <p className="font-mono text-xs text-muted-foreground">
              User ID: {user.id}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              onClick={handleLogout}
              disabled={actionLoading !== null}
            >
              {actionLoading === "logout" ? "Signing out..." : "Sign out"}
            </Button>
            <Button
              variant="destructive"
              onClick={handleLogoutAll}
              disabled={actionLoading !== null || sessions.length <= 1}
            >
              {actionLoading === "logout-all"
                ? "Revoking others..."
                : "Logout other devices"}
            </Button>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border bg-elevated/60 px-6 py-3.5">
          <div>
            <h2 className="text-sm font-medium text-foreground">
              Active Redis Sessions
            </h2>
            <p className="text-xs text-muted-foreground">
              Loaded from{" "}
              <code className="font-mono text-foreground">
                GET /auth/sessions
              </code>
            </p>
          </div>
          <span className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground">
            {sessions.length} active
          </span>
        </div>

        {sessions.length === 0 ? (
          <div className="p-6 text-xs text-muted-foreground">
            No active sessions found.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-foreground">
                      {session.id}
                    </span>
                    {session.current && (
                      <span className="rounded bg-success-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-success">
                        Current device
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {session.userAgent ?? "Browser / API Client"}
                    {session.ip ? ` · IP ${session.ip}` : ""}
                  </p>
                </div>

                {!session.current && (
                  <Button
                    variant="outline"
                    className="h-8 px-3 text-xs"
                    disabled={actionLoading !== null}
                    onClick={() => handleRevoke(session.id)}
                  >
                    {actionLoading === session.id ? "Revoking..." : "Revoke"}
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
