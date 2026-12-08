"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { api, type AgentUser } from "./api";
import { AppShell } from "./app-shell";
import { LoginScreen } from "./login-screen";
import { ToastProvider } from "./ui/toast";

const SessionContext = createContext<AgentUser | null>(null);
const SignOutContext = createContext<() => void>(() => {});

export function useAgent(): AgentUser {
  const user = useContext(SessionContext);
  if (!user) throw new Error("Sign in first.");
  return user;
}

export function useSignOut(): () => void {
  return useContext(SignOutContext);
}

function PostLoginRoute({ user, children }: { user: AgentUser; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (pathname === "/login") router.replace(user.role === "admin" ? "/admin/overview" : "/desk");
  }, [pathname, router, user.role]);
  return children;
}

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AgentUser | null | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") return;
    let active = true;
    api<{ user: AgentUser }>("/api/me")
      .then((result) => { if (active) setUser(result.user); })
      .catch(() => { if (active) setUser(null); });
    return () => { active = false; };
  }, [pathname]);

  if (pathname === "/") return <>{children}</>;

  if (user === undefined) {
    return (
      <main className="rabtelo-login-loading" aria-live="polite">
        <span className="rabtelo-login-spinner" aria-hidden="true" />
        <p>Checking your Rabtelo workspace…</p>
      </main>
    );
  }

  if (!user) return <LoginScreen onSuccess={setUser} />;

  const signOut = () => setUser(null);
  return (
    <SessionContext.Provider value={user}>
      <SignOutContext.Provider value={signOut}>
        <ToastProvider>
          <AppShell user={user} onSignOut={signOut}>
            <PostLoginRoute user={user}>{children}</PostLoginRoute>
          </AppShell>
        </ToastProvider>
      </SignOutContext.Provider>
    </SessionContext.Provider>
  );
}
