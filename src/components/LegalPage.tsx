import Link from "next/link";
import { LEGAL } from "@/lib/legal";

/** Moldura das páginas de texto legal: cabeçalho, largura de leitura e rodapé com os dois documentos. */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-3">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-bold text-brand-ink">a</span>
            {LEGAL.service}
          </Link>
          <Link href="/chat" className="ml-auto text-sm text-muted hover:text-ink">
            Abrir o app
          </Link>
        </div>
      </header>

      <main className="legal mx-auto max-w-3xl px-5 py-10">
        <h1>{title}</h1>
        <p className="text-sm text-muted">Última atualização: {LEGAL.updatedAt}</p>
        {children}
      </main>

      <footer className="border-t border-line">
        <nav className="mx-auto flex max-w-3xl flex-wrap gap-x-5 gap-y-1 px-5 py-5 text-sm text-muted" aria-label="Documentos">
          <Link href="/termos" className="hover:text-ink">
            Termos de Uso
          </Link>
          <Link href="/privacidade" className="hover:text-ink">
            Política de Privacidade
          </Link>
          <Link href="/termos#regras" className="hover:text-ink">
            Regras da comunidade
          </Link>
          <Link href="/termos#seguranca-infantil" className="hover:text-ink">
            Segurança infantil
          </Link>
        </nav>
      </footer>
    </div>
  );
}
