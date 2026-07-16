import { mockLatency } from "@/lib/sleep";
import { mockUsers } from "@/mock";
import { setAuthTokens, clearAuthTokens } from "@/lib/auth-storage";
import { getCookie, setCookie, deleteCookie } from "@/lib/cookies";
import type { AuthSession, AuthTokens, User, UserRole } from "@/types";

// Demo credentials: any seeded user email with password "password123".
const DEMO_PASSWORD = "password123";
const DEMO_OTP = "123456";
const USER_ID_COOKIE = "hb_user_id";

function issueTokens(userId: string): AuthTokens {
  const payload = btoa(JSON.stringify({ sub: userId, iat: Date.now() }));
  return {
    accessToken: `demo.${payload}.access`,
    refreshToken: `demo.${payload}.refresh`,
    expiresAt: Date.now() + 1000 * 60 * 60,
  };
}

function toSession(user: User): AuthSession {
  const tokens = issueTokens(user.id);
  return { user, tokens };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export async function login({ email, password }: LoginPayload): Promise<AuthSession> {
  await mockLatency(400, 800);
  const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || password !== DEMO_PASSWORD) {
    throw new Error("Invalid email or password.");
  }
  const session = toSession(user);
  setAuthTokens(session.tokens);
  setCookie(USER_ID_COOKIE, user.id, { days: 30 });
  return session;
}

export async function register(payload: RegisterPayload): Promise<AuthSession> {
  await mockLatency(400, 800);
  const exists = mockUsers.some((u) => u.email.toLowerCase() === payload.email.toLowerCase());
  if (exists) {
    throw new Error("An account with this email already exists.");
  }
  const newUser: User = {
    id: `user_${mockUsers.length + 1}`,
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    role: "customer" as UserRole,
    isEmailVerified: false,
    addresses: [],
    createdAt: new Date().toISOString(),
  };
  const session = toSession(newUser);
  setAuthTokens(session.tokens);
  setCookie(USER_ID_COOKIE, newUser.id, { days: 30 });
  return session;
}

export async function logout(): Promise<void> {
  await mockLatency(100, 250);
  clearAuthTokens();
  deleteCookie(USER_ID_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  await mockLatency(100, 250);
  const userId = getCookie(USER_ID_COOKIE);
  if (!userId) return null;
  return mockUsers.find((u) => u.id === userId) ?? null;
}

export async function requestPasswordReset(email: string): Promise<{ message: string }> {
  await mockLatency(400, 800);
  const exists = mockUsers.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!exists) {
    throw new Error("No account found with this email address.");
  }
  return { message: "Password reset instructions have been sent to your email." };
}

export async function resetPassword(_token: string, _newPassword: string): Promise<{ message: string }> {
  await mockLatency(400, 800);
  return { message: "Your password has been reset successfully." };
}

export async function sendOtp(_destination: string): Promise<{ message: string }> {
  await mockLatency(300, 600);
  return { message: `A verification code was sent (demo code: ${DEMO_OTP}).` };
}

export async function verifyOtp(code: string): Promise<{ message: string }> {
  await mockLatency(300, 600);
  if (code !== DEMO_OTP) {
    throw new Error("Invalid verification code.");
  }
  return { message: "Verified successfully." };
}

export async function verifyEmail(_token: string): Promise<{ message: string }> {
  await mockLatency(300, 600);
  return { message: "Your email has been verified." };
}
