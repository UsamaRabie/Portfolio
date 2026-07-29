const AUTH_KEY = "portfolio_admin";

export function login(email: string, password: string): Promise<boolean> {
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

  if (email === adminEmail && password === adminPassword) {
    localStorage.setItem(AUTH_KEY, "true");
    return Promise.resolve(true);
  }
  return Promise.reject(new Error("Invalid credentials"));
}

export function logout(): Promise<void> {
  localStorage.removeItem(AUTH_KEY);
  return Promise.resolve();
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(AUTH_KEY) === "true";
}
