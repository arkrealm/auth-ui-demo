const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:3000";

export interface User {
  id: string;
  email: string;
  createdAt?: string;
}

export interface SessionInfo {
  id: string;
  current?: boolean;
  userAgent?: string | null;
  ip?: string | null;
  createdAt?: string;
  expiresAt?: string;
}

export class ApiError extends Error {
  status: number;
  details?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    details?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;

  const record = data as Record<string, unknown>;

  if (typeof record.message === "string") {
    return record.message;
  }

  if (typeof record.error === "string") {
    return record.error;
  }

  if (Array.isArray(record.error) && record.error.length > 0) {
    const messages = record.error
      .map((issue) =>
        issue &&
        typeof issue === "object" &&
        "message" in issue &&
        typeof issue.message === "string"
          ? issue.message
          : null,
      )
      .filter((msg): msg is string => Boolean(msg));

    if (messages.length > 0) {
      return messages.join(" · ");
    }
  }

  return fallback;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  const text = await response.text();
  let payload: unknown = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
  }

  if (!response.ok) {
    const fallback = `Request failed with status ${response.status}`;
    const message = extractErrorMessage(payload, fallback);
    const details =
      payload && typeof payload === "object" && "errors" in payload
        ? (payload.errors as Record<string, string[]>)
        : undefined;

    throw new ApiError(message, response.status, details);
  }

  return payload as T;
}

export const authApi = {
  register(data: { email: string; password: string }) {
    return request<{ message?: string; user?: User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  login(data: { email: string; password: string }) {
    return request<{ message?: string; user?: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async me(): Promise<User> {
    const res = await request<{ user?: User } & User>("/auth/me", {
      method: "GET",
    });
    return res.user ?? res;
  },

  logout() {
    return request<{ message?: string }>("/auth/logout", {
      method: "POST",
    });
  },

  async getSessions(): Promise<SessionInfo[]> {
    const res = await request<{ sessions?: SessionInfo[] } | SessionInfo[]>(
      "/auth/sessions",
      { method: "GET" },
    );
    return Array.isArray(res) ? res : (res.sessions ?? []);
  },

  revokeSession(sessionId: string) {
    return request<{ message?: string }>(`/auth/sessions/${sessionId}`, {
      method: "DELETE",
    });
  },

  logoutAll() {
    return request<{ success?: string; revokedCount?: number }>(
      "/auth/logout-all",
      { method: "POST" },
    );
  },
};
