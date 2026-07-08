"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useUser } from "@/lib/auth";
import { AuthInput, AuthShell } from "@/components/AuthShell";

export default function InscriptionPage() {
  const { login } = useUser();
  const router = useRouter();
  const [firstname, setFirstname] = useState("");
  const [email, setEmail] = useState("");
  const [adult, setAdult] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adult) return;
    login({ firstname: firstname || "toi", email });
    router.push("/compte");
  };

  return (
    <AuthShell
      title="Bienvenue."
      subtitle="Un compte, et tes prochaines commandes iront deux fois plus vite."
    >
      <form onSubmit={submit} className="grid gap-4">
        <AuthInput
          label="Prénom"
          required
          value={firstname}
          onChange={(e) => setFirstname(e.target.value)}
          autoComplete="given-name"
        />
        <AuthInput
          label="E-mail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <AuthInput label="Mot de passe" type="password" required minLength={8} autoComplete="new-password" />
        <label className="mt-1 flex items-start gap-3 text-[11px] leading-relaxed text-chalk/50">
          <input
            type="checkbox"
            checked={adult}
            onChange={(e) => setAdult(e.target.checked)}
            required
            className="mt-0.5 h-4 w-4 accent-[#C8F045]"
          />
          Je certifie avoir 18 ans ou plus et j&apos;accepte les{" "}
          <Link href="/cgv" className="link-underline text-chalk/70">CGV</Link> et la{" "}
          <Link href="/confidentialite" className="link-underline text-chalk/70">
            politique de confidentialité
          </Link>.
        </label>
        <button
          type="submit"
          className="font-display mt-2 h-13 rounded-full bg-lime text-sm text-ink transition-transform active:scale-95"
        >
          Créer mon compte
        </button>
      </form>
      <p className="mt-6 text-center text-[11px] text-chalk/40">
        Déjà des habitudes ici ?{" "}
        <Link href="/connexion" className="link-underline text-lime/80">
          Connecte-toi
        </Link>
      </p>
    </AuthShell>
  );
}
