"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { api, type AgentUser } from "./api";

function BrandMark() {
  return (
    <span className="rabtelo-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M8 10.5h5.5a4 4 0 0 1 0 8H8v7" />
        <path d="M8 14.5h8a6 6 0 0 1 0 12h-2" />
        <path d="M23 10v17M23 18.5h5" />
        <circle cx="28.5" cy="10.5" r="2" />
      </svg>
    </span>
  );
}

export function LoginScreen({ onSuccess }: { onSuccess: (user: AgentUser) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const result = await api<{ user: AgentUser }>("/api/login", {
        method: "POST",
        body: JSON.stringify({ username: username.trim(), password }),
      });
      onSuccess(result.user);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "We couldn’t sign you in. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="rabtelo-login-page">
      <header className="rabtelo-login-header">
        <Link className="landing-brand" href="/" aria-label="Rabtelo home">
          <BrandMark />
          <span>rabtelo</span>
        </Link>
        <Link className="rabtelo-login-back" href="/">Back to home <span aria-hidden="true">↗</span></Link>
      </header>

      <div className="rabtelo-login-layout">
        <section className="rabtelo-login-aside" aria-labelledby="login-welcome">
          <p className="landing-kicker"><span /> YOUR TEAM CALLING DESK</p>
          <h1 id="login-welcome">Good calls start with the right context.</h1>
          <p>Sign in to reach your team’s lines, customer records, and call follow-ups in one workspace.</p>
          <div className="rabtelo-login-points" aria-label="Workspace features">
            <span><i aria-hidden="true">✓</i> Team assigned SIM lines</span>
            <span><i aria-hidden="true">✓</i> Customer and order context</span>
            <span><i aria-hidden="true">✓</i> Call outcomes and notes</span>
          </div>
          <div className="rabtelo-login-illustration" aria-hidden="true">
            <div className="login-illustration-line"><i /><span>TEAM LINE</span><b>READY</b></div>
            <div className="login-illustration-wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="login-illustration-caption"><span>CALL</span><span>CONTEXT</span><span>FOLLOW-UP</span></div>
          </div>
        </section>

        <section className="rabtelo-login-panel" aria-labelledby="login-title">
          <div className="rabtelo-login-panel-heading">
            <p className="rabtelo-login-eyebrow">WELCOME BACK</p>
            <h2 id="login-title">Sign in to Rabtelo</h2>
            <p>Use the account provided by your workspace administrator.</p>
          </div>
          <form className="rabtelo-login-form" onSubmit={submit}>
            <label htmlFor="rabtelo-username">Username</label>
            <input
              id="rabtelo-username"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              disabled={submitting}
            />

            <div className="rabtelo-login-password-label">
              <label htmlFor="rabtelo-password">Password</label>
            </div>
            <div className="rabtelo-login-password-field">
              <input
                id="rabtelo-password"
                name="password"
                type={passwordVisible ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={submitting}
              />
              <button
                type="button"
                className="rabtelo-password-toggle"
                onClick={() => setPasswordVisible((visible) => !visible)}
                aria-label={passwordVisible ? "Hide password" : "Show password"}
                aria-pressed={passwordVisible}
                disabled={submitting}
              >
                {passwordVisible ? "Hide" : "Show"}
              </button>
            </div>

            {error ? <p className="rabtelo-login-error" role="alert">{error}</p> : null}
            <button className="rabtelo-login-submit" type="submit" disabled={submitting} aria-busy={submitting}>
              {submitting ? <><span className="rabtelo-login-spinner" aria-hidden="true" />Signing in…</> : <>Sign in <span aria-hidden="true">→</span></>}
            </button>
          </form>
          <p className="rabtelo-login-help">Need an account? Ask your workspace administrator.</p>
          <div className="rabtelo-login-secure"><span aria-hidden="true">⌑</span> Your workspace sign-in is private and secure</div>
        </section>
      </div>
      <footer className="rabtelo-login-footer"><span>Rabtelo workspace</span><span>Calling desk for ecommerce teams</span></footer>
    </main>
  );
}
