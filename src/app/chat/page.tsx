import type { Metadata } from "next";
import { App } from "@/components/App";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `${LEGAL.service}: suas conversas`,
  // A área logada não tem nada para os buscadores.
  robots: { index: false, follow: false },
};

export default function Chat() {
  return <App />;
}
