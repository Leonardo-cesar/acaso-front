"use client";

import Link from "next/link";
import { useState } from "react";
import { api, ApiError, setToken } from "@/lib/api";
import { LEGAL } from "@/lib/legal";
import type { Gender, Me } from "@/lib/types";

type Session = { token: string; user: Me };

export function AuthScreen({ onAuth }: { onAuth: (me: Me, token: string) => void }) {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [gender, setGender] = useState<Gender>("f");
  const [adult, setAdult] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const session =
        mode === "register"
          ? await api<Session>("POST", "/register", {
              name,
              email,
              password,
              birthdate,
              gender,
              terms: adult,
              terms_version: LEGAL.version,
            })
          : await api<Session>("POST", "/login", { email, password });
      setToken(session.token);
      onAuth(session.user, session.token);
    } catch (e) {
      setError(e instanceof ApiError ? e.first : "Algo deu errado.");
    } finally {
      setBusy(false);
    }
  }

  const register = mode === "register";

  return (
    <main className="flex min-h-dvh items-center justify-center p-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link
            href="/"
            aria-label="Página inicial"
            className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand text-2xl font-bold text-brand-ink"
          >
            a
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">Converse com alguém novo</h1>
          <p className="mt-2 text-sm text-muted">
            Um papo a dois, ao acaso. Diga quem você quer conhecer e a gente encontra.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
          {register && (
            <Field label="Apelido">
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={24}
                required
                autoComplete="nickname"
              />
            </Field>
          )}
          <Field label="E-mail">
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </Field>
          <Field label="Senha">
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={register ? 8 : undefined}
              required
              autoComplete={register ? "new-password" : "current-password"}
            />
          </Field>
          {register && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Nascimento">
                  <input
                    className="input"
                    type="date"
                    value={birthdate}
                    onChange={(e) => setBirthdate(e.target.value)}
                    required
                  />
                </Field>
                <Field label="Você é">
                  <select className="input" value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
                    <option value="f">Mulher</option>
                    <option value="m">Homem</option>
                    <option value="o">Outro</option>
                  </select>
                </Field>
              </div>
              <label className="flex items-start gap-2 pt-1 text-sm text-muted">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 accent-(--brand)"
                  checked={adult}
                  onChange={(e) => setAdult(e.target.checked)}
                  required
                />
                <span>
                  Tenho 18 anos ou mais e aceito os{" "}
                  <Link href="/termos" target="_blank" className="font-medium text-brand underline underline-offset-2">
                    Termos de Uso
                  </Link>{" "}
                  e a{" "}
                  <Link href="/privacidade" target="_blank" className="font-medium text-brand underline underline-offset-2">
                    Política de Privacidade
                  </Link>
                  .
                </span>
              </label>
            </>
          )}

          {error && (
            <p role="alert" className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
              {error}
            </p>
          )}

          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Aguarde..." : register ? "Criar conta" : "Entrar"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-muted">
          {register ? "Já tem conta?" : "Ainda não tem conta?"}{" "}
          <button
            type="button"
            className="font-medium text-brand underline-offset-2 hover:underline"
            onClick={() => {
              setMode(register ? "login" : "register");
              setError("");
            }}
          >
            {register ? "Entrar" : "Criar conta"}
          </button>
        </p>

        <p className="mt-6 flex justify-center gap-4 text-xs text-muted">
          <Link href="/" className="hover:text-ink">
            Conheça o app
          </Link>
          <Link href="/termos" className="hover:text-ink">
            Termos de Uso
          </Link>
          <Link href="/privacidade" className="hover:text-ink">
            Privacidade
          </Link>
        </p>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
