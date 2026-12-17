/** Ilustração de uma conversa, feita em HTML: não é captura de tela e não mostra gente de verdade. */
export function PhoneMock() {
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-[19rem] rounded-[2.5rem] border border-line bg-surface p-3 shadow-2xl shadow-black/15"
    >
      <div className="overflow-hidden rounded-[2rem] border border-line bg-bg">
        <div className="flex items-center gap-2.5 border-b border-line bg-surface px-4 py-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-[hsl(170_45%_38%)] text-sm font-semibold text-white">
            M
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-tight">Mari</p>
            <p className="text-[11px] text-muted">27 anos · Mulher</p>
          </div>
          <span className="text-brand">★</span>
        </div>

        <div className="flex flex-col gap-1.5 px-3 py-4 text-[13px] leading-snug">
          <p className="mx-auto mb-1 rounded-full bg-surface px-3 py-1 text-[11px] text-muted">Vocês foram pareados</p>
          <Bubble>oi! também caiu aqui por acaso? 😄</Bubble>
          <Bubble mine>oi, Mari! caí sim. o que você anda ouvindo?</Bubble>
          <Bubble>muito samba e um pouco de rock antigo</Bubble>
          <Bubble mine>então já temos assunto pra noite toda</Bubble>
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2">
              <span className="flex size-6 items-center justify-center rounded-full bg-brand text-[10px] text-brand-ink">▶</span>
              <span className="flex items-end gap-[3px]">
                {[8, 14, 10, 18, 12, 16, 9, 13, 7, 11].map((height, index) => (
                  <span key={index} className="w-[3px] rounded-full bg-muted/60" style={{ height }} />
                ))}
              </span>
              <span className="text-[11px] text-muted">0:12</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-line bg-surface px-3 py-2.5">
          <span className="flex-1 rounded-xl border border-line bg-bg px-3 py-2 text-[12px] text-muted">
            Escreva uma mensagem
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-xs text-brand-ink">➤</span>
        </div>
      </div>
    </div>
  );
}

function Bubble({ mine, children }: { mine?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <p
        className={`max-w-[82%] rounded-2xl px-3 py-2 ${
          mine ? "rounded-br-md bg-brand text-brand-ink" : "rounded-bl-md border border-line bg-surface"
        }`}
      >
        {children}
      </p>
    </div>
  );
}
