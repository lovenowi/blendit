"use client";

import { motion } from "framer-motion";
import { EASE } from "./motion";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-[90svh] items-center overflow-hidden bg-ink">
      <div aria-hidden className="absolute -left-32 top-1/4 h-96 w-96 rounded-full border border-lime/8" />
      <div aria-hidden className="absolute -right-40 bottom-10 h-[480px] w-[480px] rounded-full bg-lime/4 blur-[120px]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto w-full max-w-md px-5 py-32"
      >
        <p className="font-display text-center text-2xl text-chalk">
          BLEND<span className="text-lime">IT</span>
        </p>
        <h1 className="font-display mt-8 text-center text-3xl text-chalk">{title}</h1>
        <p className="mt-2 text-center text-xs text-chalk/40">{subtitle}</p>
        <div className="mt-8 rounded-3xl border border-chalk/10 bg-ink-2 p-7 sm:p-8">{children}</div>
      </motion.div>
    </div>
  );
}

export function AuthInput({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = `auth-${label.toLowerCase().replace(/\s/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="text-[10px] uppercase tracking-[0.15em] text-chalk/40">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="mt-1.5 h-12 w-full rounded-xl border border-chalk/15 bg-transparent px-4 text-sm text-chalk placeholder:text-chalk/25 focus:border-lime focus:outline-none"
      />
    </div>
  );
}
