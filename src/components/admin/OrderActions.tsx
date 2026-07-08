"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OrderStatus } from "@/lib/orders";
import { STATUS_LABEL, STATUS_ORDER } from "@/lib/order-status";

export function OrderActions({
  id,
  status,
  trackingCarrier,
  trackingNumber,
}: {
  id: string;
  status: OrderStatus;
  trackingCarrier?: string;
  trackingNumber?: string;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [carrier, setCarrier] = useState(trackingCarrier ?? "");
  const [tracking, setTracking] = useState(trackingNumber ?? "");
  const [msg, setMsg] = useState<string | null>(null);

  const patch = async (body: Record<string, unknown>, okMsg: string) => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setMsg(data.error ?? "Échec de la mise à jour.");
        return;
      }
      setMsg(okMsg);
      router.refresh();
    } catch {
      setMsg("Erreur réseau.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-chalk/10 bg-chalk/[0.03] p-5">
      <p className="text-[11px] uppercase tracking-[0.15em] text-chalk/40">Statut de la commande</p>
      <select
        value={status}
        disabled={saving}
        onChange={(e) => patch({ status: e.target.value }, "Statut mis à jour.")}
        className="mt-2 w-full rounded-lg border border-chalk/15 bg-ink px-3 py-2.5 text-sm text-chalk outline-none focus:border-lime"
      >
        {STATUS_ORDER.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABEL[s]}
          </option>
        ))}
      </select>

      <p className="mt-6 text-[11px] uppercase tracking-[0.15em] text-chalk/40">Suivi de livraison</p>
      <div className="mt-2 space-y-2">
        <input
          value={carrier}
          onChange={(e) => setCarrier(e.target.value)}
          placeholder="Transporteur (Colissimo, Mondial Relay…)"
          className="w-full rounded-lg border border-chalk/15 bg-ink px-3 py-2.5 text-sm text-chalk outline-none focus:border-lime"
        />
        <input
          value={tracking}
          onChange={(e) => setTracking(e.target.value)}
          placeholder="N° de suivi"
          className="w-full rounded-lg border border-chalk/15 bg-ink px-3 py-2.5 text-sm text-chalk outline-none focus:border-lime"
        />
        <button
          disabled={saving}
          onClick={() =>
            patch(
              { trackingCarrier: carrier, trackingNumber: tracking },
              "Suivi enregistré.",
            )
          }
          className="w-full rounded-full border border-chalk/20 py-2.5 text-sm text-chalk transition-colors hover:border-lime hover:text-lime disabled:opacity-50"
        >
          Enregistrer le suivi
        </button>
      </div>

      {status !== "expediee" && status !== "livree" && (
        <button
          disabled={saving}
          onClick={() => patch({ status: "expediee" }, "Commande marquée expédiée.")}
          className="mt-4 w-full rounded-full bg-lime py-2.5 text-sm font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          Marquer comme expédiée
        </button>
      )}

      {msg && <p className="mt-3 text-xs text-chalk/60">{msg}</p>}
    </div>
  );
}
