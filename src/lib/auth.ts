"use client";

import { useEffect, useState } from "react";

/**
 * Compte client de démonstration, stocké localement.
 * En production : remplacer par une vraie authentification côté serveur.
 */
export interface User {
  firstname: string;
  email: string;
}

const KEY = "blendit-user";

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw) as User);
    } catch {
      /* noop */
    }
    setLoading(false);
  }, []);

  const login = (u: User) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(u));
    } catch {
      /* noop */
    }
    setUser(u);
  };

  const logout = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* noop */
    }
    setUser(null);
  };

  return { user, loading, login, logout };
}
