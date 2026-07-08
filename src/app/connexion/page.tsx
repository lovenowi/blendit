"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "@/lib/auth";
import { AuthInput, AuthShell } from "@/components/AuthShell";

export default function ConnexionPage() {
  const { login } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ firstname: email.split("@")[0] || "toi", email });
    router.push("/compte");
  };

  return (
    <AuthShell
      title="Re-bonjour."
      subtitle="Ton compte, tes commandes, tes fleurs préférées."
    >
      <form onSubmit={submit} className="grid gap-4">
        <AuthInput
          label="E-mail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <AuthInput label="Mot de passe" type="password" required autoComplete="current-password" />
        <button
          type="submit"
          className="font-display mt-2 h-13 rounded-full bg-lime text-sm text-ink transition-transform active:scale-95"
        >
          Me connecter
        </button>
      </form>
      <p className="mt-6 text-center text-[11px] text-chalk/40">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="link-underline text-lime/80">
          Inscris-toi
        </Link>{" "}
        — c&apos;est 30 secondes.
      </p>
    </AuthShell>
  );
}
