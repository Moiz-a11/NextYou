// ─── API Configuration ───────────────────────────────────────────────────────
const BASE_URL = "/api/backend";

// ─── Types matching backend schemas ──────────────────────────────────────────

export interface UserResponse {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface AuthResponse {
  token: string;
  user: UserResponse;
}

export interface OnboardingRequest {
  current_self: string[];
  future_self: string[];
  learning_style: string;
  media_preference: string;
  goals: string[];
}

export interface Recommendation {
  title: string;
  description: string;
  type: string;
}

export interface RoadmapItem {
  step: number;
  title: string;
  description: string;
  status: string;
}

export interface ProfileData {
  current_self: string[];
  future_self: string[];
  learning_style: string;
  media_preference: string;
  goals: string[];
}

export interface DashboardResponse {
  profile: ProfileData;
  recommendations: Recommendation[];
  roadmap: RoadmapItem[];
}

export interface FeedbackRequest {
  user_id: number;
  rating: number;
  feedback: string;
}

// ─── Token helpers ────────────────────────────────────────────────────────────

export const getToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("nextyou_token");
};

export const getUser = (): UserResponse | null => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("nextyou_user");
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
};

export const saveAuth = (token: string, user: UserResponse) => {
  localStorage.setItem("nextyou_token", token);
  localStorage.setItem("nextyou_user", JSON.stringify(user));
};

export const clearAuth = () => {
  localStorage.removeItem("nextyou_token");
  localStorage.removeItem("nextyou_user");
};

// ─── Base fetch wrapper ───────────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || "Request failed");
  }

  return res.json();
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function signup(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/auth/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
  saveAuth(data.token, data.user);
  return data;
}

export async function login(
  email: string,
  password: string
): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  saveAuth(data.token, data.user);
  return data;
}

// ─── Onboarding ───────────────────────────────────────────────────────────────

export async function submitOnboarding(
  payload: OnboardingRequest
): Promise<{ message: string }> {
  return apiFetch("/onboarding", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export async function getDashboard(userId: number): Promise<DashboardResponse> {
  return apiFetch(`/dashboard/${userId}`);
}

// ─── Feedback ─────────────────────────────────────────────────────────────────

export async function submitFeedback(
  payload: FeedbackRequest
): Promise<{ message: string; feedback_id: number }> {
  return apiFetch("/feedback", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
