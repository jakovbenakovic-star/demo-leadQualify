"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

export function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoaded(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  if (!loaded) return null;

  return (
    <nav className="border-b border-border px-6 py-3 flex items-center justify-between">
      <Link
        href="/"
        className="text-sm font-semibold text-text-primary tracking-tight"
      >
        Lead Qualifier
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link
              href="/history"
              className="text-xs text-text-muted hover:text-text-secondary transition-colors font-mono uppercase tracking-wide"
            >
              History
            </Link>
            <span className="text-xs text-text-muted">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-xs text-text-muted hover:text-text-secondary transition-colors font-mono uppercase tracking-wide cursor-pointer"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="text-xs text-text-muted hover:text-text-secondary transition-colors font-mono uppercase tracking-wide"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
