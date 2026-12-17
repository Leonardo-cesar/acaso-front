import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${LEGAL.service}`,
  description: `Quais dados o ${LEGAL.service} coleta, para que usa, com quem compartilha e como você exerce os seus direitos.`,
};

export default function Privacidade() {
  const { service, operator, contactEmail } = LEGAL;

  return (
    <LegalPage title="Política de Privacidade">
      <p>
        Esta política explica quais dados pessoais o {service} trata, para que, por quanto tempo e quais são os seus
        direitos, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018) e o Marco Civil da Internet (Lei
        12.965/2014). Ela complementa os <Link href="/termos">Termos de Uso</Link>.
      </p>

      <h2 id="resumo">Em poucas palavras</h2>
      <ul>
        <li>Coletamos só o necessário para criar a sua conta, parear você com alguém e entregar as conversas.</li>
        <li>Não vendemos os seus dados e hoje não usamos anúncios nem ferramentas de rastreamento.</li>
        <li>As conversas não são lidas no dia a dia, mas a moderação pode ver uma conversa que foi denunciada.</li>
        <li>Você pode excluir a conta pelo app. Isso apaga o perfil, as conversas e os arquivos.</li>
      </ul>

      <h2 id="controlador">1. Quem é o responsável pelos dados</h2>
      <p>
        O controlador dos dados é {operator}. Para qualquer assunto sobre dados pessoais, inclusive falar com o
        encarregado, escreva para {contactEmail}.
      </p>

      <h2 id="dados">2. Quais dados tratamos</h2>

      <h3>Dados que você informa</h3>
      <ul>
        <li>
          <strong>Cadastro:</strong> apelido, e-mail, senha, data de nascimento e gênero. A senha é guardada de forma
          cifrada (hash) e ninguém da equipe consegue lê-la.
        </li>
        <li>
          <strong>Perfil:</strong> o texto de apresentação, se você escrever um.
        </li>
        <li>
          <strong>Preferências de busca:</strong> o gênero e a faixa de idade de quem você quer conhecer.
        </li>
        <li>
          <strong>Conversas:</strong> as mensagens de texto, fotos e áudios que você envia, com data e hora e a
          indicação de leitura.
        </li>
        <li>
          <strong>Organização e segurança:</strong> as conversas que você favoritou, as pessoas que você bloqueou, a
          sua escolha de mostrar ou não as fotos de cada contato e as denúncias que você fez.
        </li>
      </ul>

      <h3>Dados gerados pelo uso</h3>
      <ul>
        <li>
          <strong>Registros de acesso:</strong> endereço IP, data e hora, tipo de navegador e o endereço acessado,
          gravados pelo servidor.
        </li>
        <li>
          <strong>Aceite dos termos:</strong> a data e a versão dos termos que você aceitou no cadastro.
        </li>
        <li>
          <strong>Notificações:</strong> se você ativar, guardamos o endereço de entrega criado pelo seu navegador
          para enviar os avisos àquele aparelho.
        </li>
        <li>
          <strong>Moderação:</strong> denúncias recebidas contra a sua conta, a decisão tomada e eventual suspensão.
        </li>
      </ul>

      <h3>O que fica no seu aparelho</h3>
      <p>
        O app guarda no seu navegador uma chave de sessão, para você não precisar entrar toda vez, e a inscrição das
        notificações. Não usamos cookies de publicidade nem de rastreamento.
      </p>

      <h3>Dados sensíveis</h3>
      <p>
        Não pedimos dados sensíveis, como saúde, religião, opinião política ou orientação sexual. Se você decidir
        contar algo assim em uma conversa ou no perfil, essa informação será tratada apenas para entregar a mensagem a
        quem você escolheu. Evite compartilhar o que você não gostaria que saísse dali.
      </p>

      <h2 id="finalidades">3. Para que usamos e com qual base legal</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Finalidade</th>
              <th>Dados</th>
              <th>Base legal (LGPD)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Criar e manter a sua conta</td>
              <td>Cadastro e perfil</td>
              <td>Execução do contrato</td>
            </tr>
            <tr>
              <td>Confirmar que o serviço só é usado por adultos</td>
              <td>Data de nascimento</td>
              <td>Obrigação legal e legítimo interesse</td>
            </tr>
            <tr>
              <td>Encontrar alguém compatível para conversar</td>
              <td>Gênero, idade e preferências de busca</td>
              <td>Execução do contrato</td>
            </tr>
            <tr>
              <td>Entregar e guardar as conversas</td>
              <td>Mensagens, fotos e áudios</td>
              <td>Execução do contrato</td>
            </tr>
            <tr>
              <td>Enviar notificações de mensagem nova</td>
              <td>Endereço de entrega do navegador</td>
              <td>Consentimento, que você pode retirar a qualquer momento</td>
            </tr>
            <tr>
              <td>Analisar denúncias, prevenir abuso e fraude</td>
              <td>Denúncias, conversa denunciada e registros de acesso</td>
              <td>Legítimo interesse e proteção da vida e da segurança</td>
            </tr>
            <tr>
              <td>Guardar registros de acesso</td>
              <td>IP, data e hora</td>
              <td>Obrigação legal (Marco Civil da Internet)</td>
            </tr>
            <tr>
              <td>Responder pedidos seus e de autoridades</td>
              <td>Os necessários para cada caso</td>
              <td>Obrigação legal e exercício de direitos</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Não usamos os seus dados para decisões automatizadas que produzam efeitos jurídicos, nem para criar perfis de consumo.</p>

      <h2 id="visibilidade">4. O que as outras pessoas veem</h2>
      <ul>
        <li>
          Quem conversa com você vê o seu apelido, a sua idade (não a data de nascimento), o seu gênero, o texto do
          perfil e o que você enviar na conversa.
        </li>
        <li>O seu e-mail nunca é mostrado a outros usuários.</li>
        <li>Favoritar, bloquear e denunciar são ações suas: a outra pessoa não é avisada.</li>
        <li>
          As fotos que você recebe de um contato novo ficam ocultas até você decidir mostrá-las. Antes de enviar, o
          app reduz a sua foto e remove os dados embutidos no arquivo, como o local onde ela foi tirada.
        </li>
      </ul>

      <h2 id="moderacao">5. Quem da equipe pode ver as suas conversas</h2>
      <p>
        As conversas não têm criptografia de ponta a ponta. Elas trafegam cifradas entre o seu aparelho e o servidor
        (HTTPS) e ficam guardadas no servidor para que os dois participantes possam relê-las.
      </p>
      <p>
        A equipe não acompanha conversas no dia a dia. Quando uma pessoa é denunciada, a moderação passa a ter acesso
        às mensagens recentes daquela conversa específica, incluindo fotos e áudios, além do apelido, da idade e do
        gênero dos dois participantes, para decidir se houve violação. O acesso é restrito a contas de moderação.
      </p>

      <h2 id="compartilhamento">6. Com quem compartilhamos</h2>
      <ul>
        <li>
          <strong>Hospedagem:</strong> a empresa que fornece o servidor onde o serviço roda guarda os dados em nosso
          nome, sem poder usá-los para fins próprios.
        </li>
        <li>
          <strong>Serviços de notificação do navegador:</strong> se você ativar as notificações, o aviso passa pelo
          serviço do fabricante do seu navegador (por exemplo Google, Mozilla ou Apple). O conteúdo vai cifrado de
          forma que só o seu aparelho consegue ler.
        </li>
        <li>
          <strong>Autoridades:</strong> mediante ordem judicial ou requisição legal, e por iniciativa nossa nos casos
          de suspeita de crime grave, em especial abuso ou exploração sexual de crianças e adolescentes.
        </li>
      </ul>
      <p>Não vendemos, alugamos nem cedemos dados pessoais para publicidade.</p>
      <p>
        Alguns desses fornecedores podem manter servidores fora do Brasil. Quando isso acontece, a transferência é
        feita apenas para prestar o serviço e com as garantias previstas na LGPD.
      </p>

      <h2 id="prazo">7. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Conta, perfil e conversas:</strong> enquanto a conta existir. Ao excluir a conta, o perfil, as
          conversas de que você participa e os arquivos enviados nelas são apagados. A conversa também deixa de
          existir para a outra pessoa.
        </li>
        <li>
          <strong>Registros de acesso:</strong> por até 6 meses, como determina o Marco Civil da Internet, e depois
          descartados.
        </li>
        <li>
          <strong>Inscrição de notificações:</strong> até você desativar, sair da conta naquele aparelho ou o
          navegador invalidar a inscrição.
        </li>
        <li>
          <strong>Suspensões e casos graves:</strong> os dados de uma conta suspensa podem ser mantidos pelo tempo
          necessário para impedir um novo cadastro, para defesa em processos e para cumprir obrigações legais, mesmo
          depois de um pedido de exclusão.
        </li>
      </ul>

      <h2 id="direitos">8. Seus direitos</h2>
      <p>A LGPD garante a você, entre outros, os direitos de:</p>
      <ul>
        <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
        <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
        <li>pedir a exclusão, a anonimização ou o bloqueio de dados desnecessários ou tratados de forma irregular;</li>
        <li>receber os seus dados em formato que permita levá-los a outro serviço (portabilidade);</li>
        <li>saber com quem os dados foram compartilhados;</li>
        <li>retirar o consentimento, por exemplo desativando as notificações;</li>
        <li>se opor a um tratamento que considere irregular;</li>
        <li>reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</li>
      </ul>
      <p>
        Parte disso você faz sozinho: excluir a conta e desativar as notificações estão no próprio app. Para os
        demais pedidos, escreva para {contactEmail} a partir do e-mail cadastrado. Respondemos em até 15 dias.
      </p>

      <h2 id="seguranca">9. Como protegemos os dados</h2>
      <ul>
        <li>Conexão cifrada (HTTPS) entre o seu aparelho e o servidor.</li>
        <li>Senhas guardadas apenas como hash.</li>
        <li>Fotos e áudios em área privada do servidor, entregues só aos dois participantes da conversa.</li>
        <li>Acesso de moderação limitado a contas autorizadas e às conversas denunciadas.</li>
      </ul>
      <p>
        Nenhum sistema é totalmente seguro. Se ocorrer um incidente que possa trazer risco ou dano relevante a você,
        avisaremos você e a ANPD, como a lei determina.
      </p>

      <h2 id="menores">10. Menores de idade</h2>
      <p>
        O {service} não é destinado a menores de 18 anos e não coleta dados deles de propósito. Se soubermos que uma
        conta pertence a um menor, ela será encerrada e os dados apagados, salvo o que precisar ser preservado para
        comunicar às autoridades. Veja a seção de{" "}
        <Link href="/termos#seguranca-infantil">segurança infantil</Link> nos Termos de Uso.
      </p>

      <h2 id="alteracoes">11. Alterações nesta política</h2>
      <p>
        Esta política pode mudar, por exemplo se passarmos a exibir anúncios ou a oferecer planos pagos. A data no
        topo indica a versão em vigor, e mudanças relevantes serão avisadas no app antes de valer.
      </p>

      <h2 id="contato">12. Contato</h2>
      <p>
        Dúvidas e pedidos sobre dados pessoais: {contactEmail}.
        <br />
        Controlador: {operator}.
      </p>
    </LegalPage>
  );
}
