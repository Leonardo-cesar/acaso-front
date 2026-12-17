"use client";

import { useState } from "react";

const REASONS = [
  { value: "assedio", label: "Assédio" },
  { value: "nudez", label: "Nudez ou conteúdo sexual" },
  { value: "ofensa", label: "Ofensa ou discurso de ódio" },
  { value: "spam", label: "Spam ou golpe" },
  { value: "menor", label: "Parece ser menor de idade" },
  { value: "outro", label: "Outro motivo" },
];

type Props = {
  name: string;
  onSubmit: (reason: string, details: string) => Promise<void>;
  onClose: () => void;
};

export function ReportDialog({ name, onSubmit, onClose }: Props) {
  const [reason, setReason] = useState("assedio");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit(reason, details);
    } catch {
      setError("Não foi possível enviar a denúncia.");
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-title"
        className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-5"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
      >
        <div>
          <h2 id="report-title" className="text-lg font-semibold">
            Denunciar {name}
          </h2>
          <p className="mt-1 text-sm text-muted">
            A moderação analisa a denúncia. A pessoa é bloqueada para você na hora.
          </p>
        </div>

        <div className="space-y-1.5">
          {REASONS.map((item) => (
            <label key={item.value} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="radio"
                name="reason"
                className="size-4 accent-(--brand)"
                checked={reason === item.value}
                onChange={() => setReason(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>

        <textarea
          className="input min-h-20 resize-none"
          maxLength={1000}
          placeholder="Quer contar mais? (opcional)"
          aria-label="Detalhes"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-primary" disabled={busy}>
            {busy ? "Enviando..." : "Denunciar"}
          </button>
        </div>
      </form>
    </div>
  );
}
