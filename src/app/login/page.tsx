"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, type AuthState } from "./actions";

const inputClasses =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/50 outline-none transition-all focus:border-accent/50 focus:ring-1 focus:ring-accent/20 hover:border-border-hover";

const labelClasses =
  "block text-[10px] font-medium uppercase tracking-[0.15em] text-text-muted font-mono mb-1.5";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    login,
    null
  );

  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center px-6">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="inline-block w-8 h-0.5 bg-accent mb-4" />
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Welcome back
          </h1>
          <p className="mt-1 text-xs text-text-muted">
            Sign in to your account
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          {state?.error && (
            <div className="rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error">
              {state.error}
            </div>
          )}

          <div>
            <label htmlFor="email" className={labelClasses}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              required
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelClasses}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              required
              className={inputClasses}
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-text-primary text-background px-6 py-3 text-sm font-semibold tracking-wide transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer mt-2"
          >
            {pending ? (
              <span className="inline-flex items-center justify-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-background/30 border-t-background animate-spin" />
                Signing in
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-text-muted">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
