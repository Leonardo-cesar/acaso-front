import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: `Termos de Uso | ${LEGAL.service}`,
  description: `Regras para usar o ${LEGAL.service}: quem pode usar, o que é proibido, moderação e responsabilidades.`,
};

export default function Termos() {
  const { service, operator, contactEmail } = LEGAL;

  return (
    <LegalPage title="Termos de Uso">
      <p>
        Estes termos são o acordo entre você e o {service}, um serviço de bate-papo que coloca duas pessoas adultas
        para conversar. Ao criar uma conta você declara que leu e aceita este documento e a{" "}
        <Link href="/privacidade">Política de Privacidade</Link>. Se não concordar, não use o serviço.
      </p>

      <h2 id="resumo">Em poucas palavras</h2>
      <ul>
        <li>O {service} é só para quem tem 18 anos ou mais.</li>
        <li>Você conversa com desconhecidos. Trate as pessoas com respeito e cuide das suas informações.</li>
        <li>Nudez, conteúdo sexual, assédio, ofensa, spam e golpe são proibidos.</li>
        <li>Qualquer conteúdo sexual envolvendo menores resulta em suspensão imediata e comunicação às autoridades.</li>
        <li>Você pode bloquear ou denunciar qualquer pessoa, e pode excluir a sua conta quando quiser.</li>
      </ul>

      <h2 id="servico">1. O serviço</h2>
      <p>
        O {service} é oferecido por {operator}. Você informa quem quer conhecer (gênero e faixa de idade) e o serviço
        procura alguém compatível que também esteja procurando. A partir daí vocês trocam mensagens de texto, fotos e
        áudios em uma conversa só dos dois.
      </p>
      <p>
        O pareamento é feito ao acaso entre as pessoas disponíveis. O {service} não verifica a identidade de ninguém,
        não confere antecedentes e não garante que as informações de um perfil sejam verdadeiras.
      </p>

      <h2 id="quem-pode-usar">2. Quem pode usar</h2>
      <ul>
        <li>Você precisa ter 18 anos completos ou mais. No cadastro você informa a data de nascimento e declara a idade.</li>
        <li>Informar uma idade falsa é violação destes termos e leva à exclusão da conta.</li>
        <li>Você não pode usar o serviço se a sua conta já foi suspensa por violar as regras.</li>
        <li>Cada pessoa pode ter uma conta, que é pessoal e não pode ser cedida ou vendida.</li>
      </ul>

      <h2 id="conta">3. Sua conta</h2>
      <ul>
        <li>Use um e-mail seu e uma senha que você não use em outros lugares. Você responde pelo que for feito com a sua conta.</li>
        <li>O apelido é o nome que as outras pessoas veem. Não use o nome de outra pessoa, de marca ou termo ofensivo.</li>
        <li>Se desconfiar de acesso indevido, troque a senha e avise pelo contato no fim deste documento.</li>
      </ul>

      <h2 id="regras">4. Regras da comunidade</h2>
      <p>Ao usar o {service} você concorda em não:</p>
      <ul>
        <li>enviar nudez, conteúdo sexual explícito ou pedidos de conteúdo sexual;</li>
        <li>assediar, ameaçar, perseguir, humilhar ou insistir depois de um não;</li>
        <li>praticar discriminação ou discurso de ódio por raça, cor, etnia, religião, origem, gênero, orientação sexual, deficiência ou idade;</li>
        <li>enviar spam, propaganda, correntes, links maliciosos ou tentar aplicar golpes e pedir dinheiro;</li>
        <li>se passar por outra pessoa, por funcionário do {service} ou por autoridade;</li>
        <li>divulgar dados pessoais de terceiros ou expor conversas e fotos de outra pessoa sem autorização dela;</li>
        <li>oferecer ou procurar serviços sexuais, drogas, armas ou qualquer atividade ilegal;</li>
        <li>incentivar automutilação, suicídio ou violência;</li>
        <li>usar robôs, scripts ou meios automáticos para criar contas, enviar mensagens ou coletar dados;</li>
        <li>tentar burlar bloqueios, suspensões ou as proteções técnicas do serviço.</li>
      </ul>

      <h2 id="seguranca-infantil">5. Segurança de crianças e adolescentes</h2>
      <p>
        O {service} não é destinado a menores de 18 anos e tem tolerância zero com abuso e exploração sexual de
        crianças e adolescentes. É proibido, sem exceção:
      </p>
      <ul>
        <li>enviar, pedir, guardar ou divulgar imagens, vídeos, áudios ou textos que sexualizem menores;</li>
        <li>tentar se aproximar de um menor com intenção sexual (aliciamento), dentro ou fora do serviço;</li>
        <li>usar o serviço para combinar, facilitar ou divulgar qualquer forma de exploração de menores.</li>
      </ul>
      <p>
        Contas envolvidas nesse tipo de conduta são suspensas de imediato. O conteúdo e os registros relacionados são
        preservados e comunicados às autoridades competentes, como a Polícia Federal e o Ministério Público, e às
        entidades de proteção à infância, nos termos da lei.
      </p>
      <p>
        Se você encontrar alguém que pareça ser menor de idade ou qualquer conteúdo desse tipo, denuncie pela própria
        conversa (menu, opção Denunciar, motivo &ldquo;Parece ser menor de idade&rdquo;) ou escreva para {contactEmail}.
        Você também pode denunciar pelo Disque 100 ou pelo canal da SaferNet Brasil (denuncie.org.br).
      </p>

      <h2 id="conteudo">6. O conteúdo que você envia</h2>
      <ul>
        <li>As mensagens, fotos e áudios que você envia continuam sendo seus. Você é o único responsável por eles.</li>
        <li>
          Você nos dá uma permissão limitada, gratuita e não exclusiva para guardar, processar e entregar esse
          conteúdo à pessoa com quem você conversa, apenas para o serviço funcionar e para a moderação.
        </li>
        <li>Só envie conteúdo que você tem o direito de enviar. Não envie material protegido por direito autoral de terceiros.</li>
        <li>
          Lembre que a outra pessoa pode guardar, copiar ou fotografar o que você enviou. Depois de entregue, não há
          como garantir que o conteúdo seja apagado do aparelho dela.
        </li>
      </ul>

      <h2 id="moderacao">7. Moderação, denúncias e suspensão</h2>
      <ul>
        <li>
          Você pode bloquear qualquer pessoa pelo menu da conversa. Depois do bloqueio vocês não trocam mais mensagens
          e não são pareados de novo.
        </li>
        <li>
          Você pode denunciar qualquer pessoa pelo mesmo menu. Quando há denúncia, a equipe de moderação pode ler as
          mensagens recentes daquela conversa, inclusive fotos e áudios, para decidir. Isso está detalhado na{" "}
          <Link href="/privacidade">Política de Privacidade</Link>.
        </li>
        <li>
          Diante de uma violação, podemos advertir, suspender ou encerrar a conta, com ou sem aviso prévio, conforme a
          gravidade. Contas suspensas perdem o acesso e não podem criar outra conta.
        </li>
        <li>
          Se achar que a sua conta foi suspensa por engano, escreva para {contactEmail} explicando o caso. O pedido é
          revisto por uma pessoa.
        </li>
        <li>Denúncias falsas feitas de propósito para prejudicar alguém também são violação destes termos.</li>
      </ul>

      <h2 id="cuidados">8. Cuidados ao conversar com desconhecidos</h2>
      <ul>
        <li>Não envie documentos, senhas, dados bancários, endereço ou localização em tempo real.</li>
        <li>Nunca envie dinheiro, Pix, cartão-presente ou criptomoeda para alguém que você conheceu aqui.</li>
        <li>Desconfie de histórias urgentes, pedidos de ajuda financeira e convites para investir.</li>
        <li>Se decidir encontrar alguém pessoalmente, escolha um lugar público e avise uma pessoa de confiança.</li>
        <li>Se algo parecer errado, bloqueie e denuncie. Em caso de perigo imediato, ligue 190.</li>
      </ul>

      <h2 id="preco">9. Preço</h2>
      <p>
        O uso do {service} é gratuito. Se no futuro houver anúncios ou planos pagos, estes termos serão atualizados e
        as condições serão apresentadas antes de qualquer cobrança.
      </p>

      <h2 id="disponibilidade">10. Disponibilidade e mudanças no serviço</h2>
      <p>
        Trabalhamos para manter o serviço no ar, mas ele é oferecido como está, sem garantia de funcionamento
        ininterrupto ou livre de erros. Recursos podem ser alterados, suspensos ou encerrados. Não garantimos que você
        encontrará alguém para conversar a qualquer momento, nem o resultado de qualquer conversa.
      </p>

      <h2 id="responsabilidade">11. Responsabilidades</h2>
      <ul>
        <li>
          As conversas acontecem entre os usuários. Cada pessoa responde pelo que diz, envia e faz, dentro e fora do
          serviço, inclusive em encontros presenciais.
        </li>
        <li>
          Na medida permitida pela lei, o {service} não responde por danos causados pela conduta de outros usuários
          nem por prejuízos decorrentes de informações que você decidiu compartilhar.
        </li>
        <li>
          Nada nestes termos afasta direitos que a lei brasileira garante a você, em especial os do Código de Defesa
          do Consumidor, nem a responsabilidade nos casos em que a lei a impõe.
        </li>
      </ul>

      <h2 id="encerramento">12. Como encerrar sua conta</h2>
      <p>
        Você pode excluir a sua conta a qualquer momento pelo próprio app, no link &ldquo;Excluir conta&rdquo;. A
        exclusão apaga o seu perfil, as suas conversas e os arquivos enviados nelas, e não pode ser desfeita. Se não
        conseguir acessar a conta, peça a exclusão por {contactEmail}.
      </p>

      <h2 id="alteracoes">13. Alterações nestes termos</h2>
      <p>
        Estes termos podem ser atualizados. A data no topo indica a versão em vigor. Mudanças relevantes serão
        avisadas no app antes de valer, e continuar usando o serviço depois disso significa que você aceita a nova
        versão.
      </p>

      <h2 id="lei">14. Lei aplicável</h2>
      <p>
        Estes termos seguem as leis do Brasil. Fica eleito o foro do domicílio do usuário para resolver qualquer
        questão relacionada a eles.
      </p>

      <h2 id="contato">15. Contato</h2>
      <p>
        Dúvidas, pedidos e denúncias: {contactEmail}.
        <br />
        Responsável pelo serviço: {operator}.
      </p>
    </LegalPage>
  );
}
