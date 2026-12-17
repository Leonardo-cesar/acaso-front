import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { API_URL } from "./api";
import type { Conversation, Message } from "./types";

type Handlers = {
  onMatch: (conversation: Conversation) => void;
  onMessage: (message: Message) => void;
  onRead: (conversationId: number) => void;
};

/** Abre o canal privado da pessoa. Devolve a função que fecha a conexão. */
export function connectRealtime(userId: number, token: string, handlers: Handlers): () => void {
  const scheme = process.env.NEXT_PUBLIC_REVERB_SCHEME ?? "http";
  const port = Number(process.env.NEXT_PUBLIC_REVERB_PORT ?? 8090);

  (window as unknown as { Pusher: typeof Pusher }).Pusher = Pusher;

  const echo = new Echo({
    broadcaster: "reverb",
    key: process.env.NEXT_PUBLIC_REVERB_KEY ?? "",
    wsHost: process.env.NEXT_PUBLIC_REVERB_HOST ?? window.location.hostname,
    wsPort: port,
    wssPort: port,
    forceTLS: scheme === "https",
    enabledTransports: ["ws", "wss"],
    authEndpoint: `${API_URL}/api/broadcasting/auth`,
    auth: { headers: { Authorization: `Bearer ${token}`, Accept: "application/json" } },
  });

  echo
    .private(`user.${userId}`)
    .listen(".match.found", (e: { conversation: Conversation }) => handlers.onMatch(e.conversation))
    .listen(".message.sent", (e: { message: Message }) => handlers.onMessage(e.message))
    .listen(".messages.read", (e: { conversation_id: number }) => handlers.onRead(e.conversation_id));

  return () => echo.disconnect();
}
