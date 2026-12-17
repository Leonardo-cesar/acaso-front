import Link from "next/link";
import { LEGAL } from "@/lib/legal";
import { PhoneMock } from "./PhoneMock";

/** Endereço do app dentro do site. */
export const APP_PATH = "/chat";

const STEPS = [
  {
    title: "Diga quem você quer conhecer",
    text: "Escolha o gênero e a faixa de idade. Você só é pareado com quem também procura alguém como você.",
  },
  {
    title: "Toque em Procurar",
    text: "Quando aparecer alguém compatível, a conversa abre sozinha. Só vocês dois, sem grupo e sem plateia.",
  },
  {
    title: "Mande um oi",
    text: "Se o papo for bom, guarde nos favoritos e continue depois. Se não for, é só procurar outra pessoa.",
  },
];

const FEATURES = [
  {
    icon: "★",
    title: "Favoritos",
    text: "Marque as conversas que valem a pena e encontre todas em um toque.",
  },
  {
    icon: "📷",
    title: "Fotos e áudios",
    text: "Quando só texto não dá conta, mande uma foto ou grave um áudio.",
  },
  {
    icon: "🔔",
    title: "Avisos de mensagem",
    text: "Ative as notificações e saiba na hora quando alguém responder.",
  },
  {
    icon: "🌗",
    title: "Claro ou escuro",
    text: "O visual acompanha o tema do seu aparelho, de dia e de noite.",
  },
  {
    icon: "💻",
    title: "Celular e computador",
    text: "Funciona direto no navegador. No computador, a lista fica ao lado da conversa.",
  },
  {
    icon: "🗑️",
    title: "Sair é simples",
    text: "Você exclui a conta pelo próprio app, e as suas conversas vão junto.",
  },
];

const SAFETY = [
  {
    title: "Fotos só com a sua permissão",
    text: "A foto de um contato novo chega oculta. Ela só aparece se você decidir mostrar.",
  },
  {
    title: "Bloqueie quando quiser",
    text: "Um toque no menu da conversa e a pessoa não fala mais com você, nem volta no sorteio.",
  },
  {
    title: "Denúncias analisadas por gente",
    text: "A moderação lê a conversa denunciada e pode suspender a conta de quem desrespeita as regras.",
  },
  {
    title: "Só para maiores de 18",
    text: "O cadastro pede a data de nascimento. Nudez, assédio, ofensa e spam não são permitidos.",
  },
];

const INSTALL = [
  {
    device: "iPhone",
    steps: ["Abra este site no Safari.", "Toque em Compartilhar.", "Escolha Adicionar à Tela de Início."],
    note: "As notificações precisam do iOS 16.4 ou mais novo.",
  },
  {
    device: "Android",
    steps: ["Abra este site no Chrome.", "Toque no menu de três pontos.", "Escolha Instalar app ou Adicionar à tela inicial."],
    note: null,
  },
  {
    device: "Computador",
    steps: ["Abra no Chrome, Edge, Safari ou Firefox.", "Entre na sua conta.", "Não precisa instalar nada."],
    note: null,
  },
];

const FAQ = [
  {
    question: `O ${LEGAL.service} é grátis?`,
    answer: "Sim. Criar a conta e conversar não custa nada.",
  },
  {
    question: "Quem pode usar?",
    answer: "Pessoas com 18 anos ou mais. Contas de menores e contas que desrespeitam as regras da comunidade são encerradas.",
  },
  {
    question: "Com quem eu vou conversar?",
    answer:
      "Com uma pessoa por vez, sorteada entre quem está procurando naquele momento e combina com o seu filtro de gênero e idade. Quem você já conheceu ou bloqueou não volta no sorteio.",
  },
  {
    question: "O que as outras pessoas veem de mim?",
    answer: "O seu apelido, a sua idade, o seu gênero e o que você enviar na conversa. O seu e-mail nunca é mostrado.",
  },
  {
    question: "As minhas conversas são privadas?",
    answer:
      "Só os dois participantes têm acesso à conversa. A equipe não acompanha conversas no dia a dia, mas, se uma delas for denunciada, a moderação pode ler as mensagens recentes para decidir. Os detalhes estão na Política de Privacidade.",
  },
  {
    question: "Como bloqueio ou denuncio alguém?",
    answer: "Abra o menu no topo da conversa e escolha Bloquear ou Denunciar. A outra pessoa não é avisada.",
  },
  {
    question: "Tem app na loja?",
    answer:
      "Não. O app funciona pelo navegador e pode ser adicionado à tela inicial do celular, onde abre em tela cheia como qualquer outro.",
  },
  {
    question: "Como excluo a minha conta?",
    answer: "No app, toque em Excluir conta no rodapé da lista de conversas e confirme com a sua senha. Isso apaga o perfil e as conversas.",
  },
];

export function Landing() {
  return (
    <div id="topo" className="min-h-dvh">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
          <a href="#topo" className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-bold text-brand-ink">a</span>
            {LEGAL.service}
          </a>
          <nav className="hidden flex-1 items-center gap-5 text-sm text-muted md:flex" aria-label="Seções">
            <a href="#como-funciona" className="hover:text-ink">
              Como funciona
            </a>
            <a href="#recursos" className="hover:text-ink">
              Recursos
            </a>
            <a href="#seguranca" className="hover:text-ink">
              Segurança
            </a>
            <a href="#instalar" className="hover:text-ink">
              No celular
            </a>
            <a href="#duvidas" className="hover:text-ink">
              Dúvidas
            </a>
          </nav>
          <Link href={APP_PATH} className="btn-primary ml-auto px-4 py-2 text-sm md:ml-0">
            Entrar
          </Link>
        </div>
      </header>

      <main id="conteudo">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Uma conversa nova, com alguém que você <span className="text-brand">ainda não conhece</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              O {LEGAL.service} sorteia uma pessoa para um papo a dois. Você diz quem quer conhecer, manda um oi e vê
              até onde a conversa vai.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={APP_PATH} className="btn-primary px-6 py-3 text-base">
                Começar a conversar
              </Link>
              <a href="#como-funciona" className="btn-ghost px-6 py-3 text-base">
                Como funciona
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <li>✓ Grátis</li>
              <li>✓ Conversas a dois</li>
              <li>✓ Só maiores de 18</li>
              <li>✓ Sem instalar nada</li>
            </ul>
          </div>
          <PhoneMock />
        </section>

        <section id="como-funciona" className="scroll-mt-20 border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Do cadastro ao primeiro oi em um minuto</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-line bg-bg p-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand text-lg font-semibold text-brand-ink">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="recursos" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Feito para a conversa render</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-line bg-surface p-6">
                <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-brand/12 text-xl text-brand">
                  {feature.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="seguranca" className="scroll-mt-20 border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:py-20">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Quem decide é você</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Conversar com desconhecidos pede cuidado. Você usa um apelido, conta só o que quiser e tem as
                ferramentas para encerrar qualquer conversa.
              </p>
              <p className="mt-6 text-sm">
                <Link href="/termos#regras" className="font-medium text-brand underline underline-offset-2">
                  Leia as regras da comunidade
                </Link>
              </p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {SAFETY.map((item) => (
                <li key={item.title} className="rounded-2xl border border-line bg-bg p-5">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="instalar" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-20">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">No celular, abre como um app</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Não tem loja nem download. Adicione o {LEGAL.service} à tela inicial e ele abre em tela cheia, com as
            mesmas conversas do computador.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {INSTALL.map((item) => (
              <li key={item.device} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="text-lg font-semibold">{item.device}</h3>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 leading-relaxed text-muted">
                  {item.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                {item.note && <p className="mt-3 text-sm text-muted">{item.note}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section id="duvidas" className="scroll-mt-20 border-y border-line bg-surface">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Perguntas frequentes</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span aria-hidden className="text-xl text-muted transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            A próxima boa conversa pode começar agora
          </h2>
          <p className="mt-4 text-muted">Crie a conta em um minuto e procure alguém para conversar.</p>
          <Link href={APP_PATH} className="btn-primary mt-8 px-7 py-3 text-base">
            Começar a conversar
          </Link>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <p className="flex items-center gap-2 font-semibold">
              <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-sm font-bold text-brand-ink">a</span>
              {LEGAL.service}
            </p>
            <p className="mt-2 text-sm text-muted">Bate-papo a dois, ao acaso, para adultos que gostam de conhecer gente.</p>
          </div>
          <nav className="grid gap-2 text-sm text-muted" aria-label="Documentos">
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
        </div>
        <p className="border-t border-line px-5 py-4 text-center text-xs text-muted">
          © 2026 {LEGAL.service}. Serviço exclusivo para maiores de 18 anos.
        </p>
      </footer>
    </div>
  );
}
