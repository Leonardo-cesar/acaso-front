"use client";

import { useEffect, useRef, useState } from "react";
import { ApiError } from "@/lib/api";
import { audioFileName, MAX_BYTES, prepareImage } from "@/lib/media";
import { GENDER_LABEL, type Conversation, type Me, type Message } from "@/lib/types";
import { Avatar } from "./Avatar";
import { MessageMedia } from "./MessageMedia";

export type Outgoing = { type: "text"; body: string } | { type: "image" | "audio"; file: File };

type Props = {
  me: Me;
  conversation: Conversation;
  messages: Message[] | undefined;
  onSend: (message: Outgoing) => Promise<void>;
  onBack: () => void;
  onBlock: () => void;
  onReport: () => void;
  onFavorite: (favorite: boolean) => void;
  onAllowMedia: () => void;
};

const time = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });
const MAX_RECORDING_SECONDS = 120;

export function ChatPanel(props: Props) {
  const { me, conversation, messages, onSend, onBack, onBlock, onReport, onFavorite, onAllowMedia } = props;
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);
  const [sending, setSending] = useState(false);
  const [seconds, setSeconds] = useState<number | null>(null); // null = não está gravando
  const bottom = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const discard = useRef(false);
  const other = conversation.other;
  const recording = seconds !== null;

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [messages?.length, conversation.id]);

  // Trocar de conversa ou sair da tela no meio de uma gravação descarta o áudio e solta o microfone.
  useEffect(() => {
    return () => {
      discard.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);

  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => (value === null ? value : value + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [recording]);

  // Limite de duração: ao chegar nele, o áudio é enviado como está.
  useEffect(() => {
    if (seconds !== null && seconds >= MAX_RECORDING_SECONDS && recorder.current?.state === "recording") {
      recorder.current.stop();
    }
  }, [seconds]);

  async function deliver(message: Outgoing, fallback: string) {
    setError("");
    setSending(true);
    try {
      await onSend(message);
    } catch (e) {
      setError(e instanceof ApiError && e.status === 422 ? e.first : fallback);
      throw e;
    } finally {
      setSending(false);
    }
  }

  async function submit() {
    const body = draft.trim();
    if (!body) return;
    setDraft("");
    try {
      await deliver({ type: "text", body }, "Não foi possível enviar. Tente de novo.");
    } catch {
      setDraft(body);
    }
  }

  async function pickImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    try {
      const prepared = await prepareImage(file);
      if (prepared.size > MAX_BYTES) return setError("A foto passa de 5 MB.");
      await deliver({ type: "image", file: prepared }, "Não foi possível enviar a foto.");
    } catch (e) {
      if (!(e instanceof ApiError)) setError("Não foi possível ler essa foto.");
    }
  }

  async function startRecording() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      return setError("Este navegador não grava áudio.");
    }

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return setError("Sem acesso ao microfone. Libere a permissão no navegador.");
    }

    const chunks: Blob[] = [];
    const instance = new MediaRecorder(stream);
    discard.current = false;

    instance.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    instance.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      recorder.current = null;
      setSeconds(null);
      if (discard.current || chunks.length === 0) return;

      const mime = instance.mimeType || "audio/webm";
      const file = new File(chunks, audioFileName(mime), { type: mime });
      if (file.size > MAX_BYTES) return setError("O áudio passa de 5 MB.");
      deliver({ type: "audio", file }, "Não foi possível enviar o áudio.").catch(() => {});
    };

    recorder.current = instance;
    instance.start();
    setSeconds(0);
  }

  function stopRecording(send: boolean) {
    discard.current = !send;
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  const details = [other.age ? `${other.age} anos` : null, other.gender ? GENDER_LABEL[other.gender] : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <section className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-line bg-surface px-3 py-2.5">
        <button className="icon-btn md:hidden" onClick={onBack} aria-label="Voltar para as conversas">
          ←
        </button>
        <Avatar profile={other} size={40} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold leading-tight">{other.name}</p>
          <p className="truncate text-xs text-muted">{details}</p>
        </div>
        <button
          className={`icon-btn ${conversation.favorite ? "text-brand" : "text-muted"}`}
          onClick={() => onFavorite(!conversation.favorite)}
          aria-pressed={conversation.favorite}
          aria-label={conversation.favorite ? "Tirar dos favoritos" : "Adicionar aos favoritos"}
          title={conversation.favorite ? "Tirar dos favoritos" : "Adicionar aos favoritos"}
        >
          {conversation.favorite ? "★" : "☆"}
        </button>
        <div className="relative">
          <button className="icon-btn" onClick={() => setMenu((open) => !open)} aria-label="Mais opções" aria-expanded={menu}>
            ⋮
          </button>
          {menu && (
            <>
              <button className="fixed inset-0 z-10 cursor-default" aria-label="Fechar menu" onClick={() => setMenu(false)} />
              <div className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-lg">
                <button
                  className="menu-item"
                  onClick={() => {
                    setMenu(false);
                    onReport();
                  }}
                >
                  Denunciar
                </button>
                <button
                  className="menu-item text-danger"
                  onClick={() => {
                    setMenu(false);
                    onBlock();
                  }}
                >
                  Bloquear
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-3 py-4" role="log" aria-live="polite">
        {messages === undefined ? (
          <p className="text-center text-sm text-muted">Carregando...</p>
        ) : messages.length === 0 ? (
          <div className="mx-auto mt-10 max-w-xs text-center">
            <p className="font-medium">Vocês foram pareados.</p>
            <p className="mt-1 text-sm text-muted">Mande um oi para {other.name} e veja até onde o papo vai.</p>
          </div>
        ) : (
          <ul className="mx-auto flex max-w-2xl flex-col gap-1.5">
            {messages.map((message) => {
              const mine = message.sender_id === me.id;
              const media = message.type !== "text";
              return (
                <li key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl text-[15px] leading-snug ${media ? "p-1.5" : "px-3.5 py-2"} ${
                      mine ? "rounded-br-md bg-brand text-brand-ink" : "rounded-bl-md border border-line bg-surface"
                    }`}
                  >
                    {media ? (
                      <MessageMedia
                        message={message}
                        mine={mine}
                        allowed={conversation.show_media}
                        otherName={other.name}
                        onAllow={onAllowMedia}
                      />
                    ) : (
                      <p className="whitespace-pre-wrap break-words">{message.body}</p>
                    )}
                    <p className={`mt-0.5 text-right text-[11px] ${media ? "px-2" : ""} ${mine ? "opacity-75" : "text-muted"}`}>
                      {time.format(new Date(message.created_at))}
                      {mine && <span aria-label={message.read ? "lida" : "enviada"}> {message.read ? "✓✓" : "✓"}</span>}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div ref={bottom} />
      </div>

      {error && (
        <p role="alert" className="px-4 pb-1 text-sm text-danger">
          {error}
        </p>
      )}

      {recording ? (
        <div className="flex items-center gap-3 border-t border-line bg-surface p-2.5">
          <span className="size-3 animate-pulse rounded-full bg-danger" aria-hidden />
          <p className="flex-1 text-sm" aria-live="off">
            Gravando {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
          </p>
          <button className="btn-ghost h-11" onClick={() => stopRecording(false)}>
            Descartar
          </button>
          <button className="btn-primary h-11" onClick={() => stopRecording(true)}>
            Enviar áudio
          </button>
        </div>
      ) : (
        <form
          className="flex items-end gap-1.5 border-t border-line bg-surface p-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            ref={picker}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={pickImage}
            aria-hidden
            tabIndex={-1}
          />
          <button
            type="button"
            className="icon-btn size-11 shrink-0"
            onClick={() => picker.current?.click()}
            disabled={sending}
            aria-label="Enviar foto"
            title="Enviar foto"
          >
            📷
          </button>
          <textarea
            className="input max-h-32 min-h-11 flex-1 resize-none"
            rows={1}
            maxLength={2000}
            placeholder="Escreva uma mensagem"
            aria-label="Mensagem"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
          />
          {draft.trim() ? (
            <button className="btn-primary h-11 px-4" disabled={sending}>
              Enviar
            </button>
          ) : (
            <button
              type="button"
              className="icon-btn size-11 shrink-0"
              onClick={startRecording}
              disabled={sending}
              aria-label="Gravar áudio"
              title="Gravar áudio"
            >
              🎤
            </button>
          )}
        </form>
      )}
    </section>
  );
}
