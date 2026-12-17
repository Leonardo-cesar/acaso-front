"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, ApiError, getToken, setToken } from "@/lib/api";
import { connectRealtime } from "@/lib/realtime";
import { disablePush, enablePush, pushEnabled, pushSupported } from "@/lib/push";
import { preview, type Conversation, type Filters, type Me, type Message } from "@/lib/types";
import { AuthScreen } from "./AuthScreen";
import { Avatar } from "./Avatar";
import { ChatPanel, type Outgoing } from "./ChatPanel";
import { DeleteAccountDialog } from "./DeleteAccountDialog";
import { Moderation } from "./Moderation";
import { ReportDialog } from "./ReportDialog";
import { SearchPanel } from "./SearchPanel";

type Session = { me: Me; token: string };

export function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [boot, setBoot] = useState<"loading" | "ready" | "offline">("loading");

  const restore = useCallback(async () => {
    const token = getToken();
    if (!token) return setBoot("ready");

    try {
      const { user } = await api<{ user: Me }>("GET", "/me");
      setSession({ me: user, token });
      setBoot("ready");
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        setToken(null);
        setBoot("ready");
      } else {
        setBoot("offline");
      }
    }
  }, []);

  useEffect(() => {
    // Lê o token salvo no navegador: só existe depois de montar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    restore();
  }, [restore]);

  if (boot === "loading") {
    return <div className="flex min-h-dvh items-center justify-center text-sm text-muted">Carregando...</div>;
  }

  if (boot === "offline") {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="font-medium">Sem conexão com o servidor.</p>
        <button
          className="btn-primary"
          onClick={() => {
            setBoot("loading");
            restore();
          }}
        >
          Tentar de novo
        </button>
      </div>
    );
  }

  if (!session) {
    return <AuthScreen onAuth={(me, token) => setSession({ me, token })} />;
  }

  return <Home key={session.me.id} me={session.me} token={session.token} onLogout={() => setSession(null)} />;
}

const SEARCH_PING_MS = 10_000;

function Home({ me, token, onLogout }: { me: Me; token: string; onLogout: () => void }) {
  const [conversations, setConversations] = useState<Conversation[] | null>(null);
  const [messages, setMessages] = useState<Record<number, Message[]>>({});
  const [activeId, setActiveId] = useState<number | null>(null);
  // No celular só cabe um painel por vez; no computador a lista fica sempre à esquerda.
  const [pane, setPane] = useState<"list" | "main">("list");
  const [searching, setSearching] = useState(me.searching);
  const [searchError, setSearchError] = useState("");
  const [reporting, setReporting] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [moderating, setModerating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  // null = este navegador não tem push (ou ainda não sabemos).
  const [push, setPush] = useState<"on" | "off" | null>(null);
  const [pushError, setPushError] = useState("");
  const [filters, setFilters] = useState<Filters>({
    gender: me.seeking_gender,
    age_min: me.seeking_age_min,
    age_max: me.seeking_age_max,
  });

  const activeRef = useRef<number | null>(null);
  const knownRef = useRef<Set<number>>(new Set());
  const filtersRef = useRef(filters);

  useEffect(() => {
    activeRef.current = activeId;
    knownRef.current = new Set((conversations ?? []).map((c) => c.id));
    filtersRef.current = filters;
  }, [activeId, conversations, filters]);

  const loadConversations = useCallback(async () => {
    const data = await api<{ conversations: Conversation[] }>("GET", "/conversations");
    setConversations(data.conversations);
  }, []);

  const markRead = useCallback((id: number) => {
    setConversations((list) => list?.map((c) => (c.id === id ? { ...c, unread: 0 } : c)) ?? list);
    api("POST", `/conversations/${id}/read`).catch(() => {});
  }, []);

  const open = useCallback(
    (id: number) => {
      setActiveId(id);
      setPane("main");
      markRead(id);
      api<{ messages: Message[] }>("GET", `/conversations/${id}/messages`)
        .then((data) => setMessages((all) => ({ ...all, [id]: data.messages })))
        .catch(() => {});
    },
    [markRead],
  );

  const matched = useCallback(
    (conversation: Conversation) => {
      setSearching(false);
      setConversations((list) => [conversation, ...(list ?? []).filter((c) => c.id !== conversation.id)]);
      open(conversation.id);
    },
    [open],
  );

  const ping = useCallback(async () => {
    try {
      const data = await api<{ status: string; conversation?: Conversation }>(
        "POST",
        "/match/search",
        filtersRef.current,
      );
      if (data.status === "matched" && data.conversation) matched(data.conversation);
    } catch (e) {
      setSearching(false);
      setSearchError(e instanceof ApiError ? e.first : "Algo deu errado.");
    }
  }, [matched]);

  useEffect(() => {
    // Carga inicial da lista de conversas.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadConversations().catch(() => setConversations([]));
  }, [loadConversations]);

  // Enquanto procura, renova a presença na fila; quem para de renovar sai dela sozinho.
  useEffect(() => {
    if (!searching) return;
    const timer = window.setInterval(ping, SEARCH_PING_MS);
    return () => window.clearInterval(timer);
  }, [searching, ping]);

  useEffect(() => {
    return connectRealtime(me.id, token, {
      onMatch: matched,
      onMessage: (message) => {
        const id = message.conversation_id;
        const viewing = activeRef.current === id && document.visibilityState === "visible";

        if (!knownRef.current.has(id)) {
          loadConversations().catch(() => {});
          return;
        }

        setMessages((all) =>
          all[id] && !all[id].some((m) => m.id === message.id) ? { ...all, [id]: [...all[id], message] } : all,
        );
        setConversations((list) => {
          const current = list?.find((c) => c.id === id);
          if (!list || !current) return list;
          const updated = { ...current, last_message: message, unread: viewing ? 0 : current.unread + 1 };
          return [updated, ...list.filter((c) => c.id !== id)];
        });
        if (viewing) api("POST", `/conversations/${id}/read`).catch(() => {});
      },
      onRead: (id) =>
        setMessages((all) => (all[id] ? { ...all, [id]: all[id].map((m) => ({ ...m, read: true })) } : all)),
    });
  }, [me.id, token, matched, loadConversations]);

  useEffect(() => {
    if (!pushSupported()) return;
    pushEnabled().then((enabled) => setPush(enabled ? "on" : "off"));
  }, []);

  // Ao voltar para a aba, o que chegou na conversa aberta conta como lido.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible" && activeRef.current) markRead(activeRef.current);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [markRead]);

  const active = conversations?.find((c) => c.id === activeId) ?? null;
  const visible = onlyFavorites ? (conversations?.filter((c) => c.favorite) ?? null) : conversations;

  function startSearch() {
    setSearchError("");
    setSearching(true);
    ping();
  }

  function cancelSearch() {
    setSearching(false);
    api("DELETE", "/match/search").catch(() => {});
  }

  function showSearch() {
    setActiveId(null);
    setPane("main");
  }

  async function send(outgoing: Outgoing) {
    if (!active) return;
    const id = active.id;
    let payload: unknown = outgoing;
    if (outgoing.type !== "text") {
      const form = new FormData();
      form.append("type", outgoing.type);
      form.append("file", outgoing.file);
      payload = form;
    }
    const { message } = await api<{ message: Message }>("POST", `/conversations/${id}/messages`, payload);
    setMessages((all) => ({ ...all, [id]: [...(all[id] ?? []), message] }));
    setConversations((list) => {
      const current = list?.find((c) => c.id === id);
      if (!list || !current) return list;
      return [{ ...current, last_message: message }, ...list.filter((c) => c.id !== id)];
    });
  }

  /** Favorito e liberação de fotos: muda na tela na hora e desfaz se o servidor recusar. */
  function updateSettings(id: number, changes: { favorite?: boolean; show_media?: boolean }) {
    const patch = (values: typeof changes) =>
      setConversations((list) => list?.map((c) => (c.id === id ? { ...c, ...values } : c)) ?? list);
    const before = conversations?.find((c) => c.id === id);
    if (!before) return;

    patch(changes);
    api("PUT", `/conversations/${id}/settings`, changes).catch(() =>
      patch({ favorite: before.favorite, show_media: before.show_media }),
    );
  }

  async function togglePush() {
    setPushError("");
    try {
      if (push === "on") {
        await disablePush();
        setPush("off");
      } else {
        await enablePush();
        setPush("on");
      }
    } catch {
      setPushError("Não deu para ativar. Confira a permissão de notificações do navegador.");
    }
  }

  function forget(id: number) {
    setConversations((list) => list?.filter((c) => c.id !== id) ?? list);
    setActiveId(null);
    setPane("list");
    setReporting(false);
  }

  async function block() {
    if (!active) return;
    if (!window.confirm(`Bloquear ${active.other.name}? Vocês não vão mais se falar.`)) return;
    await api("POST", `/users/${active.other.id}/block`);
    forget(active.id);
  }

  async function report(reason: string, details: string) {
    if (!active) return;
    await api("POST", `/users/${active.other.id}/report`, { reason, details: details || null });
    forget(active.id);
  }

  async function logout() {
    await disablePush().catch(() => {});
    await api("POST", "/logout").catch(() => {});
    setToken(null);
    onLogout();
  }

  if (moderating) {
    return <Moderation onClose={() => setModerating(false)} />;
  }

  return (
    <div className="flex h-dvh">
      <aside
        className={`w-full shrink-0 flex-col border-r border-line bg-surface md:flex md:w-80 ${
          pane === "list" ? "flex" : "hidden"
        }`}
      >
        <header className="flex items-center gap-2 px-4 py-3">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-bold text-brand-ink">a</span>
          <p className="min-w-0 flex-1 truncate font-semibold">Olá, {me.name}</p>
          {me.is_admin && (
            <button className="text-sm font-medium text-brand hover:underline" onClick={() => setModerating(true)}>
              Moderação
            </button>
          )}
          <button className="text-sm text-muted hover:text-ink" onClick={logout}>
            Sair
          </button>
        </header>

        <div className="px-3 pb-3">
          <button className="btn-primary w-full py-2.5" onClick={showSearch}>
            {searching ? "Procurando..." : "Procurar alguém novo"}
          </button>
        </div>

        {push !== null && (
          <div className="px-4 pb-2 text-sm">
            <button className="text-muted underline-offset-2 hover:text-ink hover:underline" onClick={togglePush}>
              {push === "on" ? "🔔 Notificações ativas (desativar)" : "🔕 Ativar notificações"}
            </button>
            {pushError && (
              <p role="alert" className="mt-1 text-xs text-danger">
                {pushError}
              </p>
            )}
          </div>
        )}

        <div className="flex gap-1 border-b border-line px-3 pb-2" role="group" aria-label="Filtro de conversas">
          {[
            { label: "Todas", value: false },
            { label: "★ Favoritas", value: true },
          ].map((tab) => (
            <button
              key={tab.label}
              aria-pressed={onlyFavorites === tab.value}
              onClick={() => setOnlyFavorites(tab.value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                onlyFavorites === tab.value ? "bg-brand/15 text-brand" : "text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <nav className="flex-1 overflow-y-auto" aria-label="Conversas">
          {visible === null ? (
            <p className="p-4 text-sm text-muted">Carregando...</p>
          ) : visible.length === 0 ? (
            <p className="p-4 text-sm text-muted">
              {onlyFavorites
                ? "Nenhuma favorita ainda. Toque na estrela dentro de uma conversa para guardar aqui."
                : "Nenhuma conversa ainda. Toque em procurar para conhecer alguém."}
            </p>
          ) : (
            <ul>
              {visible.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => open(c.id)}
                    aria-current={c.id === activeId ? "true" : undefined}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-bg ${
                      c.id === activeId ? "bg-bg" : ""
                    }`}
                  >
                    <Avatar profile={c.other} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">
                        {c.other.name}
                        {c.other.age ? <span className="font-normal text-muted">, {c.other.age}</span> : null}
                        {c.favorite && (
                          <span className="ml-1 text-brand" aria-label="favorita">
                            ★
                          </span>
                        )}
                      </span>
                      <span className={`block truncate text-sm ${c.unread ? "font-medium text-ink" : "text-muted"}`}>
                        {c.last_message
                          ? `${c.last_message.sender_id === me.id ? "Você: " : ""}${preview(c.last_message)}`
                          : "Mande um oi"}
                      </span>
                    </span>
                    {c.unread > 0 && (
                      <span
                        className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-xs font-semibold text-brand-ink"
                        aria-label={`${c.unread} não lidas`}
                      >
                        {c.unread}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <footer className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line px-4 py-2.5 text-xs text-muted">
          <Link href="/termos" target="_blank" className="hover:text-ink">
            Termos
          </Link>
          <Link href="/privacidade" target="_blank" className="hover:text-ink">
            Privacidade
          </Link>
          <button className="ml-auto hover:text-danger" onClick={() => setDeleting(true)}>
            Excluir conta
          </button>
        </footer>
      </aside>

      <main className={`min-w-0 flex-1 md:block ${pane === "main" ? "block" : "hidden"}`}>
        {active ? (
          <ChatPanel
            key={active.id}
            me={me}
            conversation={active}
            messages={messages[active.id]}
            onSend={send}
            onBack={() => setPane("list")}
            onBlock={block}
            onReport={() => setReporting(true)}
            onFavorite={(favorite) => updateSettings(active.id, { favorite })}
            onAllowMedia={() => updateSettings(active.id, { show_media: true })}
          />
        ) : (
          <SearchPanel
            filters={filters}
            onChange={setFilters}
            searching={searching}
            error={searchError}
            onStart={startSearch}
            onCancel={cancelSearch}
            onBack={() => setPane("list")}
          />
        )}
      </main>

      {deleting && (
        <DeleteAccountDialog
          onClose={() => setDeleting(false)}
          onDeleted={() => {
            setToken(null);
            onLogout();
          }}
        />
      )}

      {reporting && active && (
        <ReportDialog name={active.other.name} onSubmit={report} onClose={() => setReporting(false)} />
      )}
    </div>
  );
}
