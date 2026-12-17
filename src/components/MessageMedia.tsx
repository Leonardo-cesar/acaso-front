"use client";

import { useEffect, useState } from "react";
import { apiBlob } from "@/lib/api";
import type { Message } from "@/lib/types";

type Props = {
  message: Message;
  mine: boolean;
  /** Se esta pessoa já liberou as fotos do outro nesta conversa. */
  allowed: boolean;
  otherName: string;
  onAllow: () => void;
  /** Endereço alternativo do arquivo (a moderação usa o dela). */
  path?: string;
};

export function MessageMedia({ message, mine, allowed, otherName, onAllow, path }: Props) {
  const hidden = message.type === "image" && !mine && !allowed;
  const url = useMediaUrl(path ?? `/messages/${message.id}/media`, !hidden);

  if (hidden) {
    return (
      <div className="flex w-56 flex-col items-center gap-2 rounded-xl bg-bg px-4 py-5 text-center">
        <span aria-hidden className="text-2xl">
          🙈
        </span>
        <p className="text-sm font-medium">Foto oculta</p>
        <p className="text-xs text-muted">Fotos de contatos novos só aparecem se você permitir.</p>
        <button className="btn-ghost mt-1 px-3 py-1.5 text-sm" onClick={onAllow}>
          Mostrar fotos de {otherName}
        </button>
      </div>
    );
  }

  if (url === "failed") {
    return <p className="text-sm italic opacity-75">Arquivo indisponível.</p>;
  }

  if (message.type === "audio") {
    return url ? (
      <audio controls src={url} className="h-10 w-60 max-w-full" />
    ) : (
      <div className="h-10 w-60 max-w-full animate-pulse rounded-full bg-black/10" />
    );
  }

  return url ? (
    <a href={url} target="_blank" rel="noreferrer">
      {/* Endereço temporário do navegador (blob): o otimizador de imagens do Next não se aplica. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={mine ? "Foto enviada por você" : `Foto enviada por ${otherName}`} className="max-h-72 rounded-xl"
        // A foto chega depois do texto: garante que ela não fique cortada no fim da conversa.
        onLoad={(event) => event.currentTarget.scrollIntoView({ block: "nearest" })}
      />
    </a>
  ) : (
    <div className="h-40 w-56 animate-pulse rounded-xl bg-black/10" />
  );
}

/** Baixa o arquivo com o token e devolve um endereço local; libera a memória ao sair. */
function useMediaUrl(path: string, enabled: boolean): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let objectUrl: string | null = null;
    let alive = true;

    apiBlob(path)
      .then((blob) => {
        if (!alive) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => alive && setUrl("failed"));

    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [path, enabled]);

  return url;
}
