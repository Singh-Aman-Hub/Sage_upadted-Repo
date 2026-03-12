// API configuration - update BASE_URL to point to your Spring Boot backend
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Helper to get stored JWT token
const getToken = (): string | null => localStorage.getItem("edubridge_token");

// Generic fetch wrapper with auth headers
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `API error: ${res.status}`);
  }

  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export const authApi = {
  login: (data: LoginRequest) =>
    apiFetch<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify(data) }),

  // Registration is handled by userApi.register, not here
  // register: (data: { name: string; email: string; password: string; role: "JUNIOR" | "SENIOR" }) =>
  //   apiFetch<AuthResponse>("/auth/register", { method: "POST", body: JSON.stringify(data) }),

  logout: () => {
    localStorage.removeItem("edubridge_token");
    localStorage.removeItem("edubridge_user");
  },

  saveSession: (res: AuthResponse) => {
    localStorage.setItem("edubridge_token", res.token);
    localStorage.setItem("edubridge_user", JSON.stringify(res.user));
  },

  getCurrentUser: (): UserProfile | null => {
    const raw = localStorage.getItem("edubridge_user");
    return raw ? JSON.parse(raw) : null;
  },
};

// ─── Users ───────────────────────────────────────────────────
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "JUNIOR" | "SENIOR" | "ADMIN";
  college?: string;
  branch?: string;
  year?: string;
  bio?: string;
  rating?: number;
  sessions?: number;
  online?: boolean;
  profileImageUrl?: string;
}

export const userApi = {
  register: (data: { name: string; email: string; password: string; role: "JUNIOR" | "SENIOR" }) =>
    apiFetch<string>("/users/register", { method: "POST", body: JSON.stringify(data) }),

  getStudents: (filters?: { college?: string; branch?: string; year?: string; name?: string }) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([k, v]) => { if (v) params.append(k, v); });
    }
    return apiFetch<UserProfile[]>(`/users/students?${params.toString()}`);
  },

  getProfile: (userId: string) =>
    apiFetch<UserProfile>(`/users/${userId}`),

  updateProfile: (userId: string, data: Partial<UserProfile>) =>
    apiFetch<UserProfile>(`/users/${userId}`, { method: "PUT", body: JSON.stringify(data) }),

  uploadProfileImage: async (userId: string, file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const token = getToken();
    const res = await fetch(`${BASE_URL}/users/${userId}/image`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    if (!res.ok) throw new Error("Image upload failed");
    return res.json();
  },

  getProfileImage: (userId: string) => `${BASE_URL}/users/${userId}/image`,
};

// ─── Chat ────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

export const chatApi = {
  sendMessage: (receiverId: string, content: string) =>
    apiFetch<ChatMessage>("/chat/send", { method: "POST", body: JSON.stringify({ receiverId, content }) }),

  getHistory: (userId: string) =>
    apiFetch<ChatMessage[]>(`/chat/history?userId=${userId}`),
};

// ─── College ─────────────────────────────────────────────────
export interface College {
  id: string;
  name: string;
  type: string;
  location?: string;
  branches?: string[];
}

export const collegeApi = {
  getAll: () => apiFetch<College[]>("/college/all"),
  create: (data: { name: string; location?: string; description?: string }) =>
    apiFetch<College>("/college/create", { method: "POST", body: JSON.stringify(data) }),
};

// ─── Forum ───────────────────────────────────────────────────
export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  commentsCount: number;
  likes: number;
}

export interface ForumComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export const forumApi = {
  // Forum endpoints should match backend:
  // - /forum/all (GET all forums)
  // - /forum/college/{collegeId} (GET forums by college)
  // - /forum/{forumId}/posts (GET posts in forum)
  // - /forum/post/{postId}/comments (GET comments on post)
  getAll: () => apiFetch<any[]>("/forum/all"),
  getByCollege: (collegeId: string) => apiFetch<any[]>(`/forum/college/${collegeId}`),
  getPosts: (forumId: string) => apiFetch<any[]>(`/forum/${forumId}/posts`),
  getComments: (postId: string) => apiFetch<any[]>(`/forum/post/${postId}/comments`),
  // Add create/update/delete as needed to match backend
};

// ─── Reports ─────────────────────────────────────────────────
export interface Report {
  id: string;
  type: "POST" | "COMMENT";
  targetId: string;
  reason: string;
  status: string;
  createdAt: string;
}

export const reportApi = {
  reportPost: (postId: string, reason: string) =>
    apiFetch<Report>(`/report/post/${postId}`, { method: "POST", body: JSON.stringify({ reason }) }),
  reportComment: (commentId: string, reason: string) =>
    apiFetch<Report>(`/report/comment/${commentId}`, { method: "POST", body: JSON.stringify({ reason }) }),
  getMyReports: () => apiFetch<Report[]>("/report/my-reports"),
};

// ─── Admin ───────────────────────────────────────────────────
export const adminApi = {
  getUsers: () => apiFetch<UserProfile[]>("/admin/users"),
  deleteUser: (userId: string) =>
    apiFetch<void>(`/admin/users/${userId}`, { method: "DELETE" }),
  getReports: () => apiFetch<Report[]>("/admin/reports"),
  resolveReport: (reportId: string) =>
    apiFetch<Report>(`/admin/reports/${reportId}/resolve`, { method: "PUT" }),
};
