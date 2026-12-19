import { FACTS as F } from "./_schema";
import type { Article } from "./_schema";
const DECISION_PT = "entre poucos minutos e alguns dias"; // = F.decisionTypical（表示用・ポルトガル語）

/**
 * 英語ページの横展開（ポルトガル語版・欧州ポルトガル語・2026-12-19）。モデル＝de-guides.ts（14本・同順・同 enSlug）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝ポルトガル旅券保持者。eVisitor 651 の対象（36か国リストにポルトガルあり・無料）。
 *    ポルトガルは ETA 601 のリストにも載っている（ドイツと同じ「両方のリスト」）→ 無料の eVisitor を選ぶ、という de 版の論理をそのまま適用。
 * ⚠️ ブラジル・アンゴラ・モザンビーク・カーボベルデ等のポルトガル語圏旅券はどちらのリストにも無い →
 *    対象者に触れるページ（passaportes-elegiveis / autorizacoes-de-viagem-comparadas / evisitor-erros-comuns 等）に
 *    「Visitor visa（subclass 600・有料・金額は書かない）」の一文を入れる。
 * ⚠️ 文体は欧州ポルトガル語のビジネス文体（você／非人称）。Markdown 禁止・アフィリエイトリンク禁止。
 * ⚠️ スラッグは evisitor-kit/slugs/pt.txt の対応表どおり。
 * ⚠️ new-passport-after-approval（novo-passaporte-apos-concessao）は公式（passport-details）どおり
 *    「ImmiAccount で旅券情報を更新→3営業日で既存ビザに紐付け」。再申請が必要なのは ETA 601 だけ。
 */
const ADDED = "2026-12-19";
const CHECKED = "15 de novembro de 2026";
/** 表示用（ポルトガル語の小数点）= F.customsAlcoholLitres */
const ALCOHOL_L = String(F.customsAlcoholLitres).replace(".", ",");
const EVISITOR_SRC = { label: "Department of Home Affairs — eVisitor (subclass 651)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651" };
const ETA_SRC = { label: "Department of Home Affairs — Electronic Travel Authority (subclass 601)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/electronic-travel-authority-601" };
const DUTY_SRC = { label: "Australian Border Force / Home Affairs — Duty free concessions", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" };

export const ptGuides: Article[] = [
  {
    slug: "sair-e-voltar-a-australia",
    enSlug: "leaving-and-returning",
    added: ADDED,
    title: "Sair e voltar a entrar: começam mais três meses?",
    description:
      "Cada entrada reinicia o prazo de três meses. Mas estadias seguidas levantam perguntas, e os agentes de fronteira podem recusar a entrada.",
    related: ["chegar-a-australia", "reembolso-de-impostos-trs", "liquidos-bagagem-de-mao"],
    blocks: [
      {
        p: `Cada chegada abre um novo período de até ${F.stayMonths} meses. Uma escapadela à Nova Zelândia ou a Bali reinicia, de facto, o prazo de cada estadia, desde que o visto continue válido.`,
      },
      { h2: "Mas continua a ser um visto de visitante" },
      {
        p: "O eVisitor é concedido no pressuposto de que vem de visita. Quem passa nove de cada doze meses na Austrália e sai do país apenas por pouco tempo não está de visita: está a viver lá com um visto de visitante. Os agentes de fronteira olham para o padrão de todas as entradas registadas no seu passaporte, e não apenas para a entrada atual.",
      },
      { h2: "O que poderá ter de apresentar ao voltar a entrar" },
      {
        ul: [
          "Um bilhete de continuação de viagem ou de regresso",
          "Meios suficientes para a estadia",
          "Provas de que vai regressar a casa: emprego, estudos, contrato de arrendamento, família",
          "Um motivo para voltar tão depressa",
        ],
      },
      { h2: "Se a entrada for recusada" },
      {
        p: "Um visto válido é uma autorização para viajar, não uma garantia de entrada. Se um agente não ficar convencido de que é um verdadeiro visitante, o visto pode ser cancelado na fronteira e será enviado de volta no próximo voo disponível. Esse registo acompanha-o depois em todos os pedidos futuros.",
      },
      { source: EVISITOR_SRC },
      {
        note: `O seu eVisitor termina no momento em que expira: ${F.validMonths} meses após a concessão. Confirme a data de concessão antes de marcar outra viagem perto do fim desse período.`,
      },
    ],
  },
  {
    slug: "perguntas-na-fronteira",
    enSlug: "border-questions",
    added: ADDED,
    title: "O que lhe perguntam à chegada à Austrália",
    description:
      "Imigração, alfândega e biossegurança são três controlos distintos, com perguntas diferentes. Quem os distingue passa muito mais depressa.",
    related: ["chegar-a-australia", "smartgate-australia", "levar-medicamentos"],
    blocks: [
      {
        p: "Os passageiros que chegam passam não por um, mas por três controlos. São feitos por entidades diferentes e cada um procura coisas diferentes. Quem responde à pergunta de um com a resposta destinada a outro só se atrasa a si próprio.",
      },
      { h2: "1. Imigração: é um verdadeiro visitante?" },
      {
        ul: [
          "Quanto tempo vai ficar e onde vai alojar-se",
          "Se tem bilhete de continuação de viagem ou de regresso",
          "Como financia a viagem",
          "Se tenciona trabalhar (com este visto, não é permitido)",
        ],
      },
      { h2: "2. Alfândega: há direitos a pagar?" },
      {
        p: `Tem de declarar mercadorias acima da franquia e dinheiro a partir do limite de declaração. A franquia para mercadorias em geral é de ${F.customsGoodsAllowance} se tiver ${F.customsAgeMin} anos ou mais (${F.customsGoodsAllowanceMinor} se for mais novo).`,
      },
      { h2: "3. Biossegurança: o que traz na bagagem?" },
      {
        p: "É neste controlo que os viajantes desprevenidos falham. A Austrália pergunta por alimentos, produtos de origem vegetal e animal e tudo o que tenha estado em contacto com terra ou água doce. Declarar não lhe custa nada; não declarar pode custar-lhe o visto.",
      },
      { h2: "O Incoming Passenger Card" },
      {
        p: "As declarações para a alfândega e a biossegurança são feitas no Incoming Passenger Card, que preenche antes da aterragem. Leve-o a sério: o cartão é uma declaração com valor legal. Se um agente encontrar na sua bagagem um artigo não declarado, o cartão serve de prova de que afirmou não o trazer.",
      },
      { source: DUTY_SRC },
      {
        note: "Se tiver dúvidas sobre se algo deve ser declarado, assinale «Sim» e deixe a decisão ao agente. Quem declara um artigo que afinal é permitido não sofre qualquer penalização.",
      },
    ],
  },
  {
    slug: "biosseguranca-australia",
    enSlug: "biosecurity",
    added: ADDED,
    title: "Biossegurança na Austrália: o que tem de declarar e porque está o visto em jogo",
    description: `Para artigos de biossegurança não declarados, a coima pode chegar a ${F.biosecurityPenaltyUnits} unidades de penalização e, para titulares de visto, ao cancelamento do visto e a um período de exclusão.`,
    related: ["chegar-a-australia", "levar-medicamentos", "smartgate-australia"],
    blocks: [
      {
        p: "A Austrália é uma ilha com uma agricultura que quer proteger. Por isso, as regras de biossegurança são rigorosas e são aplicadas no aeroporto, e não mais tarde num escritório. Quem encara a declaração como uma formalidade acaba por ser apanhado.",
      },
      { h2: "A sanção" },
      {
        p: `Uma notificação de infração por artigos não declarados pode chegar a ${F.biosecurityPenaltyUnits} unidades de penalização (penalty units). O valor em dólares de cada unidade é fixado por lei e atualizado regularmente: a página do ministério indica ${F.biosecurityFineDaff} para ${F.biosecurityPenaltyUnits} unidades, ao passo que a comunicação ministerial de atualização de 2023 indica ${F.biosecurityFineIndexed} para as mesmas ${F.biosecurityPenaltyUnits} unidades. Confirme o montante atual na página oficial antes de contar com ele.`,
      },
      { h2: "Para titulares de visto, a coima não é o pior" },
      {
        p: `Os viajantes que recebem uma notificação de infração podem ser sinalizados para cancelamento do visto. Um visto cancelado significa a saída da Austrália no próximo voo disponível e um período de exclusão de ${F.visaCancelExclusionYears} anos antes de poder voltar a apresentar um pedido.`,
      },
      { h2: "O que é efetivamente retido" },
      {
        ul: [
          "Alimentos de qualquer tipo, incluindo snacks distribuídos no avião",
          "Carne, laticínios, ovos, mel e tudo o que os contenha",
          "Fruta e legumes frescos, sementes, frutos secos",
          "Material vegetal: objetos de madeira, artigos de vime, flores",
          "Botas de caminhada, tendas e equipamento desportivo com terra ou restos de plantas",
          "Tudo o que tenha sido usado com animais ou em água doce",
        ],
      },
      { h2: "Antes de fazer a mala" },
      {
        ul: [
          "Limpe a terra do calçado e do equipamento em casa, e não na fila",
          "Coma ou deite fora os alimentos antes da aterragem",
          "Declare as recordações de madeira e de vime: são consideradas artigos de risco, não curiosidades",
        ],
      },
      { source: { label: "Department of Agriculture, Fisheries and Forestry — Infringement notices at the airport", url: "https://www.agriculture.gov.au/biosecurity-trade/policy/legislation/compliance/infringement-notice-scheme/infringement-notices-at-the-airport" } },
      {
        note: "Antes do controlo de biossegurança há contentores para deitar fora artigos. Usá-los não custa nada. Ser apanhado com o artigo na bagagem depois de ter assinalado «Não» custa.",
      },
    ],
  },
  {
    slug: "franquias-aduaneiras",
    enSlug: "customs-allowances",
    added: ADDED,
    title: "Franquias aduaneiras na Austrália: mercadorias, álcool, tabaco",
    description: `Os adultos podem levar, sem pagar direitos, mercadorias no valor de ${F.customsGoodsAllowance}, ${ALCOHOL_L} litros de álcool e ${F.customsTobaccoGrams} g de tabaco. Acima disso, tem de declarar.`,
    related: ["chegar-a-australia", "dinheiro-e-gorjetas", "reembolso-de-impostos-trs", "tabaco-vape-alcool"],
    blocks: [
      {
        p: "A alfândega é um controlo próprio, separado da biossegurança. A biossegurança pergunta se um artigo representa um risco para a Austrália; a alfândega pergunta se há direitos e impostos a pagar. Pode passar num controlo e ser retido no outro.",
      },
      { h2: "As franquias" },
      {
        ul: [
          `Mercadorias em geral: ${F.customsGoodsAllowance} se tiver ${F.customsAgeMin} anos ou mais, ${F.customsGoodsAllowanceMinor} se tiver menos de ${F.customsAgeMin}`,
          `Álcool: ${ALCOHOL_L} litros, a partir dos ${F.customsAgeMin} anos`,
          `Tabaco: ${F.customsTobaccoGrams} gramas em qualquer forma, mais um maço aberto, a partir dos ${F.customsAgeMin} anos`,
        ],
      },
      { h2: "Erros frequentes" },
      {
        ul: [
          "As compras duty-free feitas na viagem de ida contam para a franquia",
          "Os presentes também contam: o que importa é o valor do que traz consigo, e não o que pagou para si próprio",
          "As famílias nem sempre podem juntar as franquias como supõem; confirme antes de contar com isso",
        ],
      },
      { h2: "Se ultrapassar o limite" },
      {
        p: "Declare as mercadorias e apresente os comprovativos de compra para que os direitos e impostos possam ser calculados. Quem não declara mercadorias acima da franquia arrisca sanções, um processo judicial ou o cancelamento do visto. Declarar significa apenas pagar o que é devido.",
      },
      { source: DUTY_SRC },
      {
        note: `O dinheiro também tem de ser declarado na fronteira: numerário e meios de pagamento como cheques de viagem num valor total igual ou superior a ${F.cashReportThreshold} têm de ser declarados. A forma de o fazer está na página sobre dinheiro e gorjetas.`,
      },
    ],
  },
  {
    slug: "trabalhar-e-estudar",
    enSlug: "working-and-studying",
    added: ADDED,
    title: "O que o eVisitor não permite: trabalhar e estudar mais de três meses",
    description: `O eVisitor é um visto de visitante. Não é permitido trabalhar para um empregador australiano e os estudos estão limitados a ${F.studyMonths} meses.`,
    related: ["chegar-a-australia", "saude-para-visitantes"],
    blocks: [
      {
        p: `Como o eVisitor é gratuito e concedido rapidamente, há quem o veja como uma autorização sem compromisso para fazer o que quiser durante ${F.stayMonths} meses. Não é. É um visto de visitante com condições, e essas condições são aplicadas.`,
      },
      { h2: "Trabalho" },
      {
        p: "Não pode trabalhar para um empregador australiano. As atividades de visita de negócios são diferentes de trabalho: participar em reuniões, negociações ou numa conferência é, em regra, aceitável; ser pago por uma empresa australiana para realizar um trabalho não é.",
      },
      { h2: "Trabalho remoto para um empregador fora da Austrália" },
      {
        p: "Trabalhar remotamente para o seu empregador habitual no estrangeiro é uma zona cinzenta que depende de cada caso, e não é uma questão que um site comparativo deva decidir por si. Se a sua viagem depender da resposta, esclareça-a com o Department of Home Affairs antes de reservar.",
      },
      { h2: "Estudos" },
      {
        p: `Os estudos estão limitados a ${F.studyMonths} meses. Um curso de curta duração é aceitável; um semestre inteiro não. Para estudos mais longos precisa de um visto de estudante, pedido antes da viagem.`,
      },
      { h2: "Porque isto pesa mais do que parece" },
      {
        p: `O incumprimento de uma condição do visto pode levar ao cancelamento do visto, à saída do país e a um período de exclusão de até ${F.visaCancelExclusionYears} anos. O verdadeiro custo de um erro não é a coima: é não poder voltar.`,
      },
      { source: EVISITOR_SRC },
    ],
  },
  {
    slug: "evisitor-recusado",
    enSlug: "if-your-application-is-refused",
    added: ADDED,
    title: "O que acontece se o seu pedido de eVisitor for recusado?",
    description:
      "Uma recusa muda o que deve fazer a seguir. O que verificar, o que evitar e porque é que um novo pedido imediato costuma ser um erro.",
    related: ["evisitor-erros-comuns", "evisitor-ou-eta", "passaportes-elegiveis"],
    blocks: [
      {
        p: `A maioria dos pedidos de eVisitor é decidida ${DECISION_PT}. Se o seu for recusado, antes de mais nada deve perceber porquê.`,
      },
      { h2: "Não volte simplesmente a pedir" },
      {
        p: "Quem apresenta o mesmo pedido outra vez obtém, em regra, o mesmo resultado, e uma série de pedidos repetidos não ajuda. Leia a decisão: indica o motivo.",
      },
      { h2: "Motivos frequentes" },
      {
        ul: [
          "O passaporte não consta da lista do eVisitor; nesse caso, o caminho certo poderá ser a ETA ou um visto de visitante (subclass 600). Com passaporte português isto não se aplica; afeta, por exemplo, acompanhantes com outro passaporte, como os titulares de passaporte brasileiro, angolano, moçambicano ou cabo-verdiano, a quem corresponde o visto de visitante (subclass 600), que é pago.",
          "Os dados não coincidiam exatamente com o passaporte. Nomes, números e datas têm de ser introduzidos tal como constam do passaporte.",
          "Uma resposta sobre saúde ou antecedentes criminais exigiu uma análise em vez de uma decisão automática.",
        ],
      },
      { h2: "Se já tiver voos marcados" },
      {
        p: "Não viaje a contar que o assunto se resolve no aeroporto. Sem um visto válido, não o deixam embarcar. Fale com a companhia aérea sobre uma alteração da reserva enquanto esclarece qual é o pedido correto.",
      },
      {
        note: `Uma recusa não é o mesmo que um cancelamento. Se for cancelado um visto que já tem, pode aplicar-se a pedidos futuros um período de exclusão de até ${F.visaCancelExclusionYears} anos.`,
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "evisitor-para-criancas",
    enSlug: "travelling-with-children",
    added: ADDED,
    title: "As crianças precisam de um eVisitor próprio?",
    description:
      "Cada pessoa que viaja precisa do seu próprio visto, incluindo bebés. As crianças não ficam abrangidas pelo eVisitor dos pais; o pedido faz-se da mesma forma.",
    related: ["chegar-a-australia", "smartgate-australia", "saude-para-visitantes"],
    blocks: [
      {
        p: "Sim. Um eVisitor está associado a um passaporte, pelo que cada membro da família precisa do seu, incluindo um bebé que viaje ao colo de um dos pais.",
      },
      { h2: "Como fazer o pedido para uma criança" },
      {
        p: "O pedido é feito em nome da criança e com o passaporte da própria criança. Um dos pais ou o tutor pode preenchê-lo por ela. Também para crianças o visto é gratuito; não há qualquer taxa à parte.",
      },
      { h2: "Verifique primeiro o passaporte" },
      {
        p: `Os passaportes de crianças são muitas vezes emitidos por períodos mais curtos do que os dos adultos. Um passaporte que caduque dentro dos ${F.validMonths} meses de validade do visto é uma causa frequente de problemas mais tarde, porque o visto está associado ao passaporte para o qual foi concedido.`,
      },
      { h2: "Se a criança viajar só com um dos pais ou com outras pessoas" },
      {
        p: "A Austrália pode pedir, na fronteira, a autorização de quem exerce as responsabilidades parentais. Uma declaração de autorização do progenitor que não viaja e uma cópia de eventuais documentos sobre a guarda não são requisito do visto, mas poupam-lhe um atraso previsível.",
      },
      { source: { label: "Department of Home Affairs — eVisitor (subclass 651)", url: F.officialUrl } },
    ],
  },
  {
    slug: "novo-passaporte-apos-concessao",
    enSlug: "new-passport-after-approval",
    added: ADDED,
    title: "Passaporte novo depois da concessão do eVisitor: e agora?",
    description:
      "O visto está associado ao passaporte para o qual foi concedido. Um passaporte novo não o anula, mas tem de informar as autoridades.",
    related: ["evisitor-erros-comuns", "evisitor-verificar-estado", "evisitor-documentos"],
    blocks: [
      {
        p: "Acontece constantemente: o passaporte é renovado, substituído após uma perda ou reemitido após uma mudança de nome, e parte-se do princípio de que o visto se perdeu. Não se perdeu. Mas também não passa sozinho para o passaporte novo.",
      },
      { h2: "O que acontece realmente" },
      {
        p: "O eVisitor continua ligado ao número do passaporte para o qual foi concedido. As companhias aéreas e os sistemas de fronteira verificam o passaporte que apresenta. Se esse passaporte for novo, a ligação tem de ser atualizada primeiro.",
      },
      { h2: "O que deve fazer" },
      {
        ul: [
          "Inicie sessão no ImmiAccount e abra o seu pedido de eVisitor.",
          "Selecione «Update details» e depois «Change of passport details».",
          "Introduza os dados do novo passaporte e o motivo da alteração e submeta.",
          "Segundo o Department of Home Affairs, o novo passaporte fica associado ao seu visto existente no prazo de 3 dias úteis.",
        ],
      },
      {
        p: "Se não for possível fazer a alteração no ImmiAccount (por exemplo, porque não consegue importar o seu pedido para o ImmiAccount ou porque a data de nascimento no passaporte mudou), o Home Affairs remete para o formulário web «New Passport Details». Aí, o tratamento pode demorar até 14 dias.",
      },
      {
        note: "Trate disto assim que tiver o passaporte novo, e não no aeroporto. Isto aplica-se ao eVisitor. Uma ETA (subclass 601) não pode ser transferida para um passaporte novo: os titulares de ETA pedem uma nova ETA com o passaporte novo.",
      },
      { source: { label: "Department of Home Affairs — You have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" } },
    ],
  },
  {
    slug: "passaportes-elegiveis",
    enSlug: "eligible-passports",
    added: ADDED,
    checked: CHECKED,
    title: `Que passaportes dão direito ao eVisitor? Os ${F.eligibleCountries} países, e quem usa a ETA`,
    description: `O eVisitor está aberto a cidadãos de ${F.eligibleCountries} países europeus. A lista completa, os passaportes britânicos sem direito e a comparação com a ETA.`,
    related: ["evisitor-ou-eta", "o-que-e-evisitor", "transito-pela-australia", "evisitor-app"],
    blocks: [
      {
        p: `Poder ou não obter um eVisitor (subclass 651) depende da sua nacionalidade e do passaporte que tem, e não do sítio onde vive. Segundo o Department of Home Affairs, tem de ser cidadão de um de ${F.eligibleCountries} países e ter um passaporte válido desse país. Portugal faz parte da lista.`,
      },
      { h2: `Os ${F.eligibleCountries} países do eVisitor` },
      {
        p: "Alemanha, Andorra, Áustria, Bélgica, Bulgária, Chipre, Croácia, Dinamarca, Eslováquia, Eslovénia, Espanha, Estónia, Finlândia, França, Grécia, Hungria, Irlanda, Islândia, Itália, Letónia, Liechtenstein, Lituânia, Luxemburgo, Malta, Mónaco, Noruega, Países Baixos, Polónia, Portugal, Reino Unido (apenas British Citizen), República Checa, Roménia, República de São Marinho, Suécia, Suíça e Cidade do Vaticano.",
      },
      { h2: "Passaportes que não dão direito" },
      {
        ul: [
          "No caso do Reino Unido, só constam da lista os passaportes de British Citizen",
          "Não podem ser usados passaportes de British National (Overseas), British Dependent Territories Citizen, British Overseas Citizen, British Protected Person ou British Subject",
          "Não pode ser usado um passaporte para não nacionais, um certificado de identidade (certificate of identity) ou outro documento de viagem, como um Titre de Voyage",
          "No caso da Cidade do Vaticano, o passaporte tem de indicar que é cidadão da Cidade do Vaticano (Santa Sé)",
        ],
      },
      { h2: "Se o seu passaporte não constar da lista" },
      {
        p: `A ETA (subclass 601) tem a sua própria lista de ${F.etaEligibleCountries} passaportes. Inclui, entre outros, Brunei, Hong Kong (Região Administrativa Especial da China), Japão, Canadá, Malásia, Singapura, Coreia do Sul, Taiwan (exceto passaportes oficiais e diplomáticos), Estados Unidos e Reino Unido – British National (Overseas). A ETA custa ${F.etaFee}, a título de taxa de serviço da app. Os titulares de outros passaportes poderão ter acesso a um visto de visitante (subclass 600).`,
      },
      {
        note: "Se fala português mas o seu passaporte é do Brasil, de Angola, de Moçambique, de Cabo Verde ou de outro país lusófono fora da Europa, o eVisitor não está ao seu alcance: nenhum desses países consta da lista do eVisitor nem da lista da ETA. Corresponde-lhe o visto de visitante (subclass 600), que é pago e se pede no site do Department of Home Affairs.",
      },
      { h2: "Passaportes que constam das duas listas" },
      {
        p: `Segundo a nossa comparação das duas listas oficiais, ${F.bothListsCountries} passaportes constam de ambas, incluindo o português. Os restantes ${F.eligibleCountries - F.bothListsCountries} países do eVisitor não constam da lista da ETA: Bulgária, Chipre, Croácia, Eslováquia, Eslovénia, Estónia, Hungria, Letónia, Lituânia, Polónia, República Checa e Roménia. Para os passaportes que constam das duas listas, a página da ETA indica que os titulares de passaportes europeus «poderão» ter direito ao eVisitor («may be eligible») e que o pedido deste é gratuito. Com passaporte português, a escolha mais simples é, por isso, o eVisitor gratuito.`,
      },
      { h2: "Casos em que o Home Affairs remete para outro visto" },
      {
        ul: [
          "Uma condenação em qualquer país: o Home Affairs aconselha a pedir antes um visto de visitante (subclass 600) e avisa que entrar com um eVisitor tendo uma condenação pode levar à recusa da entrada",
          "Formação numa creche, estudos ou formação como médico, dentista, enfermeiro ou técnico de emergência médica, ou permanência em estabelecimentos de saúde ou hospitais: peça o visto de visitante (subclass 600) e faça os exames médicos",
          "Os cidadãos australianos não podem pedir nem o eVisitor nem a ETA, mesmo que tenham também um passaporte elegível: não precisam de visto para entrar na Austrália",
          "Famílias: é necessário um pedido para cada membro da família, incluindo crianças inscritas no passaporte de um dos pais",
        ],
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "As listas podem mudar. Antes de fazer o pedido, confirme a página oficial para o passaporte com que vai efetivamente viajar.",
      },
    ],
    faq: [
      {
        q: "Tenho um passaporte de British National (Overseas). Posso obter um eVisitor?",
        a: "Não. Os passaportes BN(O) estão excluídos do eVisitor. O passaporte BN(O) consta, em vez disso, da lista da ETA (subclass 601).",
      },
      {
        q: "Vivo em Portugal, mas tenho um passaporte não europeu (por exemplo, brasileiro). Tenho direito?",
        a: "Não. O eVisitor exige a nacionalidade de um dos países da lista e um passaporte válido desse país. A residência não altera isso. Aos passaportes brasileiros, angolanos, moçambicanos ou cabo-verdianos corresponde o visto de visitante (subclass 600). Se tiver também nacionalidade portuguesa e viajar com passaporte português, o eVisitor está disponível.",
      },
    ],
  },
  {
    slug: "evisitor-erros-comuns",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    title: "Evitar erros no eVisitor, com as indicações do Department of Home Affairs",
    description:
      "Nomes mal escritos, o formato de data errado, um pedido feito a partir da Austrália, reservar antes da concessão: os erros para os quais o Home Affairs alerta.",
    related: ["evisitor-documentos", "evisitor-recusado", "evisitor-pedido-passo-a-passo", "pagina-oficial-evisitor"],
    blocks: [
      {
        p: "O eVisitor é gratuito e costuma ser concedido depressa, o que leva a preencher o pedido à pressa. O Department of Home Affairs indica os pontos que deve verificar. Cada um dos pontos seguintes vem da sua página do eVisitor.",
      },
      { h2: "Antes de submeter" },
      {
        ul: [
          "O seu nome está escrito como no passaporte, incluindo outros nomes próprios, e não foi alterado pelo corretor automático do seu dispositivo",
          "O seu passaporte é de um dos países com direito ao eVisitor (os passaportes do Brasil, de Angola, de Moçambique ou de Cabo Verde não são: a estes corresponde o visto de visitante, subclass 600)",
          "A sua data de nascimento está no formato dd/mm/yy (dia/mês/ano)",
          "O seu endereço de e-mail está correto",
        ],
      },
      {
        p: "O Home Affairs avisa: se um visto for concedido com dados incorretos, pode haver atrasos ou ser-lhe recusada a entrada na Austrália.",
      },
      { h2: "Pedir a partir do local errado" },
      {
        p: "Tem de estar fora da Austrália quando apresenta o pedido e também quando este é decidido.",
      },
      { h2: "Reservar antes da concessão" },
      {
        p: "O Home Affairs aconselha a não organizar uma viagem à Austrália antes de as autoridades lhe comunicarem por escrito que o visto foi concedido.",
      },
      { h2: "Esperar por um e-mail que não chega" },
      {
        p: "Se não receber nenhum e-mail nas 12 horas seguintes ao pedido, verifique o estado do pedido no ImmiAccount.",
      },
      { h2: "Omitir uma condenação" },
      {
        p: "Se tiver sido condenado em qualquer país, o Home Affairs aconselha a pedir antes um visto de visitante (subclass 600). Se pedir mesmo assim um eVisitor, tem de declarar todos os crimes e responder com verdade a todas as perguntas.",
      },
      { h2: "Erros durante a estadia" },
      {
        ul: [
          "Trabalhar: o eVisitor não é um visto de trabalho. Não é permitido trabalho remunerado para um empregador australiano, e quem trabalha ou pretende trabalhar arrisca o cancelamento do visto",
          "Pensar que um cruzeiro de ida e volta reinicia o período de estadia: segundo o Home Affairs, não reinicia",
          "Estadias longas ou frequentes: na chegada seguinte podem perguntar-lhe o motivo da viagem, e o visto pode ser cancelado se não for considerado um verdadeiro visitante",
          "Ficar depois de o visto caducar sem outro visto: passa a estar ilegalmente na Austrália (unlawful non-citizen) e pode ser expulso",
        ],
      },
      { h2: "Se os seus acompanhantes pedirem a ETA" },
      {
        p: "Para si, como titular de passaporte português, o eVisitor é a opção gratuita, embora Portugal também conste da lista da ETA. Se viajar consigo alguém com um passaporte da ETA, há três pontos da página da ETA que importam: os dados da ETA têm de coincidir exatamente com o passaporte, e o Home Affairs não os pode alterar após a concessão; um passaporte novo põe fim à ETA e exige um novo pedido; e, após um encaminhamento (referral), novos pedidos de ETA na app levam ao mesmo resultado.",
      },
      { source: EVISITOR_SRC },
      { source: ETA_SRC },
      {
        note: "Se, depois do pedido, mudar o seu número de telefone, endereço de e-mail, morada ou passaporte, a página do eVisitor pede que informe as autoridades. Siga os passos indicados nessa página.",
      },
    ],
  },
  {
    slug: "transito-pela-australia",
    enSlug: "transit",
    added: ADDED,
    checked: CHECKED,
    title: `Trânsito pela Austrália: a regra das ${F.twovHours} horas e o visto de trânsito`,
    description: `Também em trânsito precisa de um visto ou de uma autorização. Quando basta o eVisitor, a regra das ${F.twovHours} horas sem visto e o visto de trânsito de ${F.transitVisaHours} horas.`,
    related: ["passaportes-elegiveis", "liquidos-bagagem-de-mao", "aeroportos-australia", "evisitor-ou-eta"],
    blocks: [
      {
        p: "O Department of Home Affairs deixa claro que todos os não cidadãos precisam de um visto ou de uma autorização para entrar na Austrália, também em estadias curtas e em trânsito, sem sair do aeroporto. Essa autorização pode resultar de três vias.",
      },
      { h2: "1. Já tem um eVisitor (ou tem direito a ele)" },
      {
        p: "O Home Affairs inclui o eVisitor, a ETA, o visto de visitante e o APEC Business Travel Card entre os vistos que permitem o trânsito pela Austrália; permitem também uma estadia mais longa. Se a sua viagem incluir uma escala na Austrália, o eVisitor cobre-a.",
      },
      { h2: "2. Trânsito sem visto (TWOV)" },
      {
        p: "Só pode fazer escala sem visto se estiverem reunidas todas as condições seguintes:",
      },
      {
        ul: [
          "Chega à Austrália de avião",
          `Tem um bilhete confirmado para sair da Austrália de avião com destino a um país terceiro no prazo de ${F.twovHours} horas após a chegada`,
          "Tem um documento de viagem válido para entrar no país de destino",
          "Não tem de passar pelo controlo de passaportes nem de sair da zona de trânsito por qualquer motivo antes do voo de ligação",
          "Tem um passaporte de um país que consta da lista TWOV",
        ],
      },
      {
        p: "Segundo a nossa comparação das duas listas oficiais, todos os países da lista do eVisitor constam também da lista TWOV, que inclui ainda outros países. O Home Affairs indica que esta informação não se aplica a apátridas e refugiados.",
      },
      { h2: "Se tiver de passar pelo controlo de passaportes" },
      {
        p: "Como motivos frequentes para ter de passar pelo controlo de passaportes, o Home Affairs refere a recolha e o novo despacho da bagagem e um voo de ligação a partir de outro terminal, e para isso precisa de visto. Se não tiver a certeza de que reúne as condições do TWOV, o Home Affairs aconselha a pedir um visto por precaução.",
      },
      { h2: "3. Visto de trânsito (subclass 771)" },
      {
        ul: [
          `Para um trânsito pela Austrália de, no máximo, ${F.transitVisaHours} horas`,
          "Gratuito",
          "É necessário um pedido para cada pessoa que viaja, incluindo bebés inscritos no passaporte de um dos pais",
          "Tem de estar fora da Austrália quando apresenta o pedido e quando este é decidido",
        ],
      },
      {
        note: "O Home Affairs avisa: se já tiver um visto para a Austrália, a concessão de um visto de trânsito põe provavelmente fim ao outro visto. Um eVisitor já permite o trânsito.",
      },
      { source: { label: "Department of Home Affairs — Transit visa (subclass 771)", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771" } },
      { source: { label: "Department of Home Affairs — Travellers eligible to transit without a visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/travellers-eligible-to-transit-without-visa" } },
      { source: { label: "Department of Home Affairs — Transit facilities at Australian airports", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/transit-771/transit-facilities-at-australian-airports" } },
    ],
    faq: [
      {
        q: "A minha escala em Sydney entre dois voos é de 10 horas. Posso fazê-la sem visto?",
        a: `Não através do TWOV, porque para isso precisa de um voo de ligação confirmado no prazo de ${F.twovHours} horas após a chegada. Precisa de um visto: com passaporte português, o eVisitor, ou um visto de trânsito (subclass 771).`,
      },
      {
        q: "Todos os aeroportos têm zona de trânsito?",
        a: "O Home Affairs publica uma página sobre as instalações de trânsito nos aeroportos australianos. Consulte-a e pergunte à sua companhia aérea pelo aeroporto que vai utilizar.",
      },
    ],
  },
  {
    slug: "evisitor-app",
    enSlug: "australian-eta-app",
    added: ADDED,
    checked: CHECKED,
    title: "Existe uma app do eVisitor? Não: a Australian ETA App serve apenas para a ETA",
    description: `O eVisitor pede-se online no ImmiAccount. A Australian ETA App serve apenas para a ETA (subclass 601) e cobra ${F.etaFee} de taxa de serviço.`,
    related: ["evisitor-ou-eta", "evisitor-pedido-passo-a-passo", "pagina-oficial-evisitor", "passaportes-elegiveis"],
    blocks: [
      {
        p: "Não existe app para o eVisitor. O guia do eVisitor do Home Affairs indica que o pedido é feito online através do ImmiAccount, onde também verifica o estado do pedido. A app oficial que encontra nas lojas de aplicações, a Australian ETA App, destina-se a outro visto: a Electronic Travel Authority (subclass 601).",
      },
      { h2: "Quem tem de usar a Australian ETA App" },
      {
        p: `Segundo o Home Affairs, os titulares de um passaporte com direito à ETA têm de pedir a ETA através da Australian ETA App. A ETA não tem taxa de pedido de visto, mas a utilização da app tem uma taxa de serviço não reembolsável de ${F.etaFee}. Quem não puder usar a app pode, segundo o Home Affairs, pedir outro visto adequado através do ImmiAccount; os titulares de passaportes europeus poderão ter direito ao eVisitor, que não tem taxa de pedido.`,
      },
      { h2: "Sobre a app" },
      {
        ul: [
          "Editor: Department of Home Affairs (indicado como fornecedor na App Store)",
          "A transferência a partir da Apple App Store e do Google Play é gratuita; a App Store indica iOS 17.6 ou posterior",
          "Precisa de um smartphone com câmara, NFC ativado e serviços de localização ativados, de um endereço de e-mail válido e de um meio de pagamento para a taxa de serviço",
        ],
      },
      { h2: "O que se faz na app" },
      {
        ul: [
          "Digitalizar o passaporte para preencher automaticamente o nome, a data de nascimento, o número do passaporte e outros dados",
          "Tirar uma fotografia ao vivo com o mesmo smartphone; é captada automaticamente quando a oval no ecrã fica verde",
          "Responder às perguntas, pagar a taxa de serviço e submeter",
          "As famílias que fazem o pedido no mesmo dispositivo podem submeter e pagar em conjunto",
          "Alguém pode ajudá-lo no pedido, mas tem de estar presente consigo",
          "A função «Visa check» da app mostra o estado do pedido",
        ],
      },
      { source: ETA_SRC },
      { source: EVISITOR_SRC },
      { source: { label: "Department of Home Affairs — ETA and AIA video guides", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/eta-and-aia-video-guides" } },
      { source: { label: "App Store — AustralianETA", url: "https://apps.apple.com/au/app/australianeta/id1527982364" } },
      { source: { label: "Google Play — AustralianETA", url: "https://play.google.com/store/apps/details?id=au.gov.homeaffairs.eta" } },
      {
        note: `Com passaporte português consta da lista do eVisitor e não precisa da app (embora Portugal também conste da lista da ETA). Faça o pedido no ImmiAccount: aí o eVisitor custa ${F.fee}.`,
      },
    ],
  },
  {
    slug: "pagina-oficial-evisitor",
    enSlug: "official-site",
    added: ADDED,
    checked: CHECKED,
    title: "A página oficial do eVisitor é o ImmiAccount: como a reconhecer e evitar burlas",
    description:
      "O Home Affairs considera o ImmiAccount o único site oficial para pedidos de visto australiano. Os endereços oficiais e os alertas de burla das autoridades.",
    related: ["evisitor-pedido-passo-a-passo", "evisitor-custo", "evisitor-verificar-estado", "evisitor-erros-comuns"],
    blocks: [
      {
        p: "O Department of Home Affairs descreve o ImmiAccount como o seu portal de imigração e como «the only official website to use when applying for an Australian visa», ou seja, o único site oficial para pedir um visto australiano. O formulário de pedido do eVisitor encontra-se no ImmiAccount.",
      },
      { h2: "Os endereços oficiais" },
      {
        ul: [
          "Informação sobre o eVisitor: immi.homeaffairs.gov.au",
          "Início de sessão no ImmiAccount e pedidos: online.immi.gov.au",
          "A Australian ETA App (apenas para a ETA): publicada pelo Department of Home Affairs",
        ],
      },
      { h2: "Quanto custa a via oficial" },
      {
        p: "O Home Affairs escreve: «The eVisitor is free.» Na página oficial não há taxa de pedido.",
      },
      { h2: "Alertas de burla do Home Affairs" },
      {
        ul: [
          "Um e-mail que diz vir do Department of Home Affairs mas cujo endereço não termina em .gov.au é uma burla",
          "Se alguém lhe pedir uma taxa adicional pela emissão do visto (por vezes chamada «CIS charge»), corte o contacto: o governo australiano não cobra taxas adicionais pela emissão de vistos",
          "Quem não o deixa consultar o seu pedido no ImmiAccount está a esconder-lhe alguma coisa",
          "Uma carta de concessão de visto que não encontra no VEVO (Visa Entitlement Verification Online) é provavelmente falsa",
          "Os funcionários do Home Affairs dizem sempre o seu nome ao telefone e nunca pedem dados do cartão de crédito nem palavras-passe",
          "Contacte apenas entidades oficiais do governo australiano: o site do Home Affairs, os Australian Biometric Collection Centres ou a embaixada, o alto-comissariado ou o consulado da Austrália no seu país",
        ],
      },
      { h2: "Se outra pessoa fizer o pedido por si" },
      {
        p: "Um ImmiAccount pode ser criado pelo próprio requerente, por um familiar em seu nome ou por um amigo que ajude no pedido. O Home Affairs indica que, na Austrália, é proibido prestar ajuda remunerada em assuntos de imigração a quem não seja migration agent registado ou advogado autorizado a exercer na Austrália, e que continua a ser responsável por verificar as condições do visto, mesmo que outra pessoa submeta o pedido.",
      },
      { source: { label: "Department of Home Affairs — How to avoid being scammed", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams/what-you-need-to-know" } },
      { source: { label: "Department of Home Affairs — Visa scams", url: "https://immi.homeaffairs.gov.au/help-support/visa-scams" } },
      { source: { label: "Department of Home Affairs — Applying online in ImmiAccount", url: "https://immi.homeaffairs.gov.au/help-support/applying-online-or-on-paper/online" } },
      { source: { label: "Department of Home Affairs — Who can help with your application", url: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/overview" } },
      { source: EVISITOR_SRC },
      {
        note: "Este site é um guia independente e não é um site do governo. Não recebemos pedidos nem pagamentos.",
      },
    ],
  },
  {
    slug: "autorizacoes-de-viagem-comparadas",
    enSlug: "travel-authorisations-compared",
    added: ADDED,
    title: "De que autorização de viagem precisa? NZeTA, eVisitor, K-ETA, ESTA e outras comparadas",
    description:
      "Nomes parecidos, regras muito diferentes. Que sistema se aplica a cada destino, quanto custa e que erros nascem das confusões.",
    related: ["evisitor-ou-eta", "passaportes-elegiveis", "evisitor-custo"],
    blocks: [
      {
        p: "Vistas de fora, as autorizações eletrónicas de viagem parecem intermutáveis. Não são. Cada país gere o seu próprio sistema, com a sua lista de elegibilidade, o seu preço e a sua própria ideia do que o documento é: uns são vistos, outros expressamente não.",
      },
      {
        p: "Esta página mostra o que é cada um. Para a Austrália é o eVisitor, e é gratuito.",
      },
      {
        note: "Há uma regra que vale em todo o lado: o pedido é feito no site do próprio governo, e nenhuma agência consegue acelerar uma decisão. Os sites que cobram várias vezes a taxa oficial preenchem por si o mesmo formulário.",
      },
      { h2: "Austrália: eVisitor ou ETA" },
      {
        p: `O eVisitor (subclass 651) é um visto e é gratuito. Os viajantes cujo passaporte não consta da lista do eVisitor usam, em vez dele, a ETA (subclass 601), que custa ${F.etaFee} e se pede na app oficial. Ambos permitem estadias de até ${F.stayMonths} meses e são válidos durante ${F.validMonths} meses. Quem não tem direito a nenhum dos dois (é o caso dos passaportes do Brasil, de Angola, de Moçambique e de Cabo Verde) precisa do visto de visitante (subclass 600), que é pago.`,
      },
      { h2: "Nova Zelândia: NZeTA" },
      {
        p: "Uma autorização de viagem prévia para passaportes de países isentos de visto, e não um visto. O custo tem duas partes: uma taxa de pedido e uma contribuição separada para a conservação e o turismo; por isso, os totais indicados variam consoante a fonte.",
      },
      { h2: "Coreia do Sul: K-ETA" },
      {
        p: "Muitas nacionalidades estão atualmente isentas, a título temporário, da K-ETA. A primeira pergunta é, por isso, se precisa mesmo dela, e só depois como a pedir.",
      },
      { h2: "Reino Unido: ETA" },
      {
        p: "Aplica-se a visitas de até 6 meses ao Reino Unido, a Jersey, a Guernsey e à Ilha de Man. O GOV.UK indica um custo de £20. O pedido é feito através do serviço oficial.",
      },
      { source: { label: "GOV.UK — Apply for an electronic travel authorisation (ETA)", url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta" } },
      { h2: "Estados Unidos: ESTA; Canadá: eTA" },
      {
        p: "Os dois países têm sistemas semelhantes para viajantes isentos de visto. Não indicamos aqui as respetivas taxas, porque não conseguimos confirmar os montantes atuais nas fontes oficiais quando escrevemos esta página, e um preço desatualizado é pior do que nenhum. Consulte diretamente as páginas oficiais, e apenas essas.",
      },
      {
        ul: [
          "Estados Unidos: esta.cbp.dhs.gov",
          "Canadá: canada.ca (Immigration, Refugees and Citizenship Canada)",
        ],
      },
      { h2: "Os erros que custam mesmo dinheiro" },
      {
        ul: [
          "Pensar que uma autorização cobre uma viagem por vários países. Cada destino tem de ser visto à parte, incluindo uma escala em que saia do aeroporto.",
          "Pensar que se trata de um visto. Uns são, outros não, e a diferença determina o que pode fazer no local.",
          "Pensar que o preço indicado é o preço final. Vários sistemas cobram uma contribuição adicional ou um montante diferente consoante a via de pedido.",
          "Pedir através de um intermediário pago a pensar que é mais rápido. É o mesmo formulário e a mesma decisão.",
        ],
      },
      { h2: "Verifique o seu próprio passaporte, e não um resumo" },
      {
        p: "As listas de elegibilidade mudam, e quem tem dois passaportes recebe muitas vezes duas respostas diferentes. Cada um dos sistemas referidos tem uma verificação oficial. Use-a para o passaporte com que vai efetivamente viajar.",
      },
    ],
  },
];
