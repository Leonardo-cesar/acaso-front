"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { GENDER_LABEL, type Message, type Profile } from "@/lib/types";
import { Avatar } from "./Avatar";
import { MessageMedia } from "./MessageMedia";

type Reported = Profile & { banned: boolean; reports_total: number };

type Report = {
  id: number;
  reason: string;
  details: string | null;
  status: "aberta" | "procedente" | "descartada";
  created_at: string;
  resolved_at: string | null;
  resolution_note: string | null;
  reporter: Profile | null;
  reported: Reported | null;
};

type Banned = Profile & { banned_at: string; ban_reason: string | null };
type Tab = "abertas" | "resolvidas" | "suspensas";

const REASON: Record<string, string> = {
  assedio: "Assédio",
  nudez: "Nudez ou conteúdo sexual",
  ofensa: "Ofensa ou discurso de ódio",
  spam: "Spam ou golpe",
  menor: "Parece ser menor de idade",
  outro: "Outro motivo",
};

const STATUS: Record<Report["status"], string> = {
  aberta: "Aberta",
  procedente: "Conta suspensa",
  descartada: "Descartada",
};

const when = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

export function Moderation({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("abertas");
  const [reports, setReports] = useState<Report[] | null>(null);
  const [banned, setBanned] = useState<Banned[] | null>(null);
  const [openCount, setOpenCount] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async (which: Tab) => {
    setError("");
    try {
      if (which === "suspensas") {
        const data = await api<{ users: Banned[] }>("GET", "/admin/users/banned");
        setBanned(data.users);
      } else {
        const data = await api<{ reports: Report[]; open_count: number }>("GET", `/admin/reports?status=${which}`);
        setReports(data.reports);
        setOpenCount(data.open_count);
      }
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Algo deu errado.");
    }
  }, []);

  useEffect(() => {
    // Carrega a lista da aba escolhida.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(tab);
  }, [tab, load]);

  function changeTab(next: Tab) {
    setTab(next);
    setSelectedId(null);
    setReports(null);
    setBanned(null);
  }

  async function unban(user: Banned) {
    if (!window.confirm(`Reativar a conta de ${user.name}?`)) return;
    await api("POST", `/admin/users/${user.id}/unban`).catch(() => setError("Não foi possível reativar."));
    load("suspensas");
  }

  const tabs: { value: Tab; label: string }[] = [
    { value: "abertas", label: openCount > 0 ? `Abertas (${openCount})` : "Abertas" },
    { value: "resolvidas", label: "Resolvidas" },
    { value: "suspensas", label: "Contas suspensas" },
  ];

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-surface px-4 py-3">
        <button className="text-sm text-muted hover:text-ink" onClick={onClose}>
          ← Voltar ao chat
        </button>
        <h1 className="text-lg font-semibold">Moderação</h1>
        <div className="flex gap-1" role="group" aria-label="Seções">
          {tabs.map((item) => (
            <button
              key={item.value}
              aria-pressed={tab === item.value}
              onClick={() => changeTab(item.value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                tab === item.value ? "bg-brand/15 text-brand" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {error && (
        <p role="alert" className="bg-danger/10 px-4 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      {tab === "suspensas" ? (
        <div className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto p-4">
          {banned === null ? (
            <p className="text-sm text-muted">Carregando...</p>
          ) : banned.length === 0 ? (
            <p className="text-sm text-muted">Nenhuma conta suspensa.</p>
          ) : (
            <ul className="space-y-2">
              {banned.map((user) => (
                <li key={user.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
                  <Avatar profile={user} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted">
                      Suspensa em {when.format(new Date(user.banned_at))}
                      {user.ban_reason ? `: ${user.ban_reason}` : ""}
                    </p>
                  </div>
                  <button className="btn-ghost text-sm" onClick={() => unban(user)}>
                    Reativar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="flex min-h-0 flex-1">
          <nav
            aria-label="Denúncias"
            className={`w-full shrink-0 overflow-y-auto border-r border-line bg-surface md:block md:w-80 ${
              selectedId === null ? "block" : "hidden"
            }`}
          >
            {reports === null ? (
              <p className="p-4 text-sm text-muted">Carregando...</p>
            ) : reports.length === 0 ? (
              <p className="p-4 text-sm text-muted">
                {tab === "abertas" ? "Nenhuma denúncia esperando análise." : "Nenhuma denúncia resolvida ainda."}
              </p>
            ) : (
              <ul>
                {reports.map((report) => (
                  <li key={report.id}>
                    <button
                      onClick={() => setSelectedId(report.id)}
                      aria-current={report.id === selectedId ? "true" : undefined}
                      className={`block w-full border-b border-line px-4 py-3 text-left transition hover:bg-bg ${
                        report.id === selectedId ? "bg-bg" : ""
                      }`}
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-medium">{report.reported?.name ?? "Conta excluída"}</span>
                        <span className="shrink-0 text-xs text-muted">{when.format(new Date(report.created_at))}</span>
                      </span>
                      <span className="block text-sm text-muted">{REASON[report.reason] ?? report.reason}</span>
                      {report.reported && report.reported.reports_total > 1 && (
                        <span className="mt-1 inline-block rounded-full bg-danger/10 px-2 py-0.5 text-xs font-medium text-danger">
                          {report.reported.reports_total} denúncias no total
                        </span>
                      )}
                      {report.status !== "aberta" && (
                        <span className="mt-1 block text-xs text-muted">{STATUS[report.status]}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </nav>

          <main className={`min-w-0 flex-1 overflow-y-auto md:block ${selectedId === null ? "hidden" : "block"}`}>
            {selectedId === null ? (
              <p className="p-6 text-sm text-muted">Escolha uma denúncia para ver a conversa.</p>
            ) : (
              <ReportDetail
                key={selectedId}
                id={selectedId}
                onBack={() => setSelectedId(null)}
                onResolved={() => {
                  setSelectedId(null);
                  load(tab);
                }}
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
}

function ReportDetail({ id, onBack, onResolved }: { id: number; onBack: () => void; onResolved: () => void }) {
  const [data, setData] = useState<{ report: Report; messages: Message[] } | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    api<{ report: Report; messages: Message[] }>("GET", `/admin/reports/${id}`)
      .then((result) => alive && setData(result))
      .catch(() => alive && setError("Não foi possível abrir a denúncia."));
    return () => {
      alive = false;
    };
  }, [id]);

  async function resolve(action: "descartar" | "suspender") {
    const name = data?.report.reported?.name ?? "esta conta";
    if (action === "suspender" && !window.confirm(`Suspender ${name}? A pessoa perde o acesso na hora.`)) return;

    setBusy(true);
    setError("");
    try {
      await api("POST", `/admin/reports/${id}/resolve`, { action, note: note.trim() || null });
      onResolved();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Algo deu errado.");
      setBusy(false);
    }
  }

  if (!data) {
    return <p className="p-6 text-sm text-muted">{error || "Carregando..."}</p>;
  }

  const { report, messages } = data;
  const reported = report.reported;

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 md:p-6">
      <button className="text-sm text-muted hover:text-ink md:hidden" onClick={onBack}>
        ← Denúncias
      </button>

      <section className="rounded-2xl border border-line bg-surface p-4">
        <div className="flex items-center gap-3">
          {reported && <Avatar profile={reported} size={48} />}
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold">{reported?.name ?? "Conta excluída"}</h2>
            {reported && (
              <p className="text-sm text-muted">
                {[
                  reported.age ? `${reported.age} anos` : null,
                  reported.gender ? GENDER_LABEL[reported.gender] : null,
                  `${reported.reports_total} ${reported.reports_total === 1 ? "denúncia" : "denúncias"} no total`,
                  reported.banned ? "conta suspensa" : null,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
        </div>

        <dl className="mt-4 space-y-2 text-sm">
          <Row label="Motivo">{REASON[report.reason] ?? report.reason}</Row>
          <Row label="Denunciado por">
            {report.reporter?.name ?? "Conta excluída"}, em {when.format(new Date(report.created_at))}
          </Row>
          {report.details && <Row label="Relato">{report.details}</Row>}
          {report.status !== "aberta" && (
            <Row label="Decisão">
              {STATUS[report.status]}
              {report.resolved_at ? `, em ${when.format(new Date(report.resolved_at))}` : ""}
              {report.resolution_note ? `. ${report.resolution_note}` : ""}
            </Row>
          )}
        </dl>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold">Conversa (últimas mensagens)</h3>
        {messages.length === 0 ? (
          <p className="text-sm text-muted">Sem mensagens para mostrar.</p>
        ) : (
          <ul className="space-y-1.5 rounded-2xl border border-line bg-surface p-3">
            {messages.map((message) => {
              const fromReported = message.sender_id === reported?.id;
              return (
                <li key={message.id} className={`rounded-xl px-3 py-2 text-sm ${fromReported ? "bg-danger/10" : "bg-bg"}`}>
                  <p className="mb-0.5 text-xs font-medium text-muted">
                    {fromReported ? `${reported?.name} (denunciado)` : (report.reporter?.name ?? "Denunciante")}
                    {" · "}
                    {when.format(new Date(message.created_at))}
                  </p>
                  {message.type === "text" ? (
                    <p className="whitespace-pre-wrap break-words">{message.body}</p>
                  ) : (
                    <MessageMedia
                      message={message}
                      mine
                      allowed
                      otherName={reported?.name ?? ""}
                      onAllow={() => {}}
                      path={`/admin/reports/${report.id}/messages/${message.id}/media`}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {report.status === "aberta" && (
        <section className="space-y-3 rounded-2xl border border-line bg-surface p-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Observação (opcional)</span>
            <textarea
              className="input min-h-20 resize-none"
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Fica registrada junto com a decisão"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <button className="btn-ghost" disabled={busy} onClick={() => resolve("descartar")}>
              Descartar denúncia
            </button>
            <button
              className="btn-primary bg-danger text-white dark:text-black"
              disabled={busy || !reported}
              onClick={() => resolve("suspender")}
            >
              Suspender conta
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <dt className="w-32 shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0 flex-1 break-words">{children}</dd>
    </div>
  );
}
