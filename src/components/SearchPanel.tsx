"use client";

import type { Filters, Gender } from "@/lib/types";

type Props = {
  filters: Filters;
  onChange: (filters: Filters) => void;
  searching: boolean;
  error: string;
  onStart: () => void;
  onCancel: () => void;
  onBack: () => void;
};

const OPTIONS: { value: Gender | null; label: string }[] = [
  { value: null, label: "Qualquer pessoa" },
  { value: "f", label: "Mulheres" },
  { value: "m", label: "Homens" },
  { value: "o", label: "Outro" },
];

export function SearchPanel({ filters, onChange, searching, error, onStart, onCancel, onBack }: Props) {
  if (searching) {
    return (
      <section className="flex h-full flex-col items-center justify-center gap-6 p-6 text-center">
        <div className="relative flex size-28 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand/25" />
          <span className="absolute inset-4 animate-pulse rounded-full bg-brand/35" />
          <span className="relative size-12 rounded-full bg-brand" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Procurando alguém...</h2>
          <p className="mt-1 text-sm text-muted" aria-live="polite">
            Assim que aparecer alguém compatível, a conversa abre sozinha.
          </p>
        </div>
        <button className="btn-ghost" onClick={onCancel}>
          Cancelar
        </button>
      </section>
    );
  }

  const setAge = (key: "age_min" | "age_max", raw: string) => {
    const value = Math.min(99, Math.max(18, Number(raw) || 18));
    const next = { ...filters, [key]: value };
    if (next.age_min > next.age_max) {
      if (key === "age_min") next.age_max = value;
      else next.age_min = value;
    }
    onChange(next);
  };

  return (
    <section className="mx-auto flex h-full w-full max-w-md flex-col justify-center gap-6 p-6">
      <button className="self-start text-sm text-muted hover:text-ink md:hidden" onClick={onBack}>
        ← Conversas
      </button>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Quem você quer conhecer?</h2>
        <p className="mt-1 text-sm text-muted">Você só é pareado com quem também procura alguém como você.</p>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Gênero</legend>
        <div className="grid grid-cols-2 gap-2">
          {OPTIONS.map((option) => {
            const active = filters.gender === option.value;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...filters, gender: option.value })}
                className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                  active ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface hover:border-muted"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Idade</legend>
        <div className="flex items-center gap-3">
          <input
            aria-label="Idade mínima"
            className="input text-center"
            type="number"
            min={18}
            max={99}
            value={filters.age_min}
            onChange={(e) => setAge("age_min", e.target.value)}
          />
          <span className="text-sm text-muted">até</span>
          <input
            aria-label="Idade máxima"
            className="input text-center"
            type="number"
            min={18}
            max={99}
            value={filters.age_max}
            onChange={(e) => setAge("age_max", e.target.value)}
          />
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <button className="btn-primary py-3 text-base" onClick={onStart}>
        Procurar
      </button>
    </section>
  );
}
