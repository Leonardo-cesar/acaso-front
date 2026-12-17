"use client";

import { useState } from "react";
import { api, ApiError } from "@/lib/api";

/** Exclusão da conta pela própria pessoa, confirmada com a senha. */
export function DeleteAccountDialog({ onDeleted, onClose }: { onDeleted: () => void; onClose: () => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("DELETE", "/me", { password });
      onDeleted();
    } catch (e) {
      setError(e instanceof ApiError && e.status === 422 ? "Senha incorreta." : "Não foi possível excluir a conta.");
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-5"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
      >
        <div>
          <h2 id="delete-title" className="text-lg font-semibold">
            Excluir minha conta
          </h2>
          <p className="mt-1 text-sm text-muted">
            Isso apaga o seu perfil, todas as suas conversas e os arquivos enviados nelas. As conversas também somem
            para as outras pessoas. Não dá para desfazer.
          </p>
        </div>

        <label className="block">
          <span className="mb-1 block text-sm font-medium">Confirme com a sua senha</span>
          <input
            className="input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-primary bg-danger text-white dark:text-black" disabled={busy || !password}>
            {busy ? "Excluindo..." : "Excluir para sempre"}
          </button>
        </div>
      </form>
    </div>
  );
}
