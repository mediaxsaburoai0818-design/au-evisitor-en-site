import { FACTS as F } from "./_schema";
import type { PracticalPack } from "./_schema";

/**
 * ポルトガル語（欧州ポルトガル語）– 入国後の実用ページ（data/pages-practical.ts / de-practical.ts の翻訳、2026-12-19）。
 * 読者: ポルトガル旅券の保有者（eVisitor 対象国＝申請可）。文体: 丁寧・非人称中心（必要な箇所のみ você）。
 * ⚠️ 数値は F 経由のみ。事実は変えず言語だけ変える。
 * ⚠️ ポルトガルは豪州と Reciprocal Health Care Agreement を結んでいない（対象11か国に含まれない）→ 健康ページの結論は「協定なし＝旅行保険を推奨」。
 * ⚠️ ドイツ/オーストリア/スイス固有の記述は削除・中立化済み。IPC 見本・SmartGate 画面の言語一覧にポルトガル語は無い（英語原文どおり、追記しない）。
 */

const CHECKED = "12 de outubro de 2026";
/** Data de verificação das páginas acrescentadas em 2026-11-15 (em inglês: 15 November 2026) */
const CHECKED_NOV = "15 de novembro de 2026";
/** Escrita em português = F.seqFlatFare („50 cent“) */
const SEQ_FLAT_FARE = "50 cêntimos";
/** Escrita decimal portuguesa do limite de alcoolemia (a partir de F.bacLimit) */
const BAC = String(F.bacLimit).replace(".", ",");
const ADDED = "2026-12-19";

export const ptPractical: PracticalPack = {
  ui: { faq: "Perguntas frequentes", source: "Fonte", related: "Temas relacionados" },
  articles: [
    {
      slug: "chegar-a-australia",
      enSlug: "arriving-in-australia",
      added: ADDED,
      title: "Chegar à Austrália: guia prático para viajantes com eVisitor",
      description:
        "O visto leva-o até ao avião. O que vem depois – SmartGate, dinheiro, reembolso de impostos, saúde, condução, emergências – verificado em fontes oficiais.",
      checked: CHECKED,
      practical: false,
      related: ["smartgate-australia", "dinheiro-e-gorjetas", "saude-para-visitantes"],
      blocks: [
        {
          p: `O eVisitor (ou a ETA, se o seu passaporte não constar da lista do eVisitor) responde apenas a uma pergunta: se pode viajar para a Austrália e permanecer até ${F.stayMonths} meses de cada vez. Não diz o que acontece no aeroporto, o que pode levar consigo, como pagar nem o que fazer se algo correr mal. É disso que tratam estas páginas. Cada página foi verificada junto da autoridade australiana competente e inclui a respetiva ligação.`,
        },
        { h2: "Na fronteira" },
        { links: ["aeroportos-australia", "smartgate-australia", "perguntas-na-fronteira", "biosseguranca-australia", "franquias-aduaneiras", "levar-medicamentos", "transito-pela-australia"] },
        { h2: "Dinheiro" },
        { links: ["dinheiro-e-gorjetas", "reembolso-de-impostos-trs"] },
        { h2: "Deslocações e comunicações" },
        { links: ["transportes-publicos", "conduzir-na-australia", "telemovel-e-cartao-sim", "tomadas-e-voltagem", "feriados-australia"] },
        { h2: "Saúde e segurança" },
        { links: ["saude-para-visitantes", "numeros-de-emergencia", "tabaco-vape-alcool"] },
        { h2: "Viagem de regresso" },
        { links: ["liquidos-bagagem-de-mao", "evisitor-validade-e-estadia", "sair-e-voltar-a-australia"] },
        {
          note: "Não existe um sistema de transportes públicos nacional – cada cidade tem o seu próprio cartão e as suas próprias regras tarifárias. A nossa página sobre transportes públicos abrange Sydney, o sudeste de Queensland e Perth. Para Melbourne, Adelaide e outras cidades, consulte a autoridade de transportes da cidade que vai visitar.",
        },
      ],
    },
    {
      slug: "smartgate-australia",
      enSlug: "smartgate-australia",
      added: ADDED,
      title: `SmartGate na Austrália: quem pode utilizá-lo (a partir dos ${F.smartgateMinAge} anos) e o que continua a ser necessário`,
      description: `As SmartGates de chegada estão abertas, num teste da ABF, a viajantes a partir dos ${F.smartgateMinAge} anos com qualquer passaporte válido. O cartão de chegada em papel continua a ser obrigatório.`,
      checked: CHECKED,
      practical: true,
      related: ["chegar-a-australia", "levar-medicamentos", "liquidos-bagagem-de-mao"],
      blocks: [
        {
          p: `As SmartGates são as portas automáticas de controlo de passaportes da Australian Border Force (ABF) nos principais aeroportos internacionais da Austrália. À chegada, a porta lê o passaporte, tira uma fotografia e compara-a com o rosto do viajante. Se tudo estiver em ordem, imprime um talão e o viajante segue em frente.`,
        },
        { h2: "Quem pode utilizar as SmartGates de chegada" },
        {
          ul: [
            "Viaja com um passaporte válido",
            `Tem pelo menos ${F.smartgateMinHeight} de altura`,
            `Tem pelo menos ${F.smartgateMinAge} anos de idade`,
            `As crianças com menos de ${F.smartgateAccompanyUnder} anos têm de ser acompanhadas por um dos pais ou pelo tutor legal`,
          ],
        },
        {
          p: `Até há pouco tempo era necessário um passaporte eletrónico (com o símbolo do chip na capa). A ABF está atualmente a testar as SmartGates de chegada para todos os passaportes, pelo que também um passaporte sem chip pode funcionar. A ABF não publica uma lista de nacionalidades: os critérios acima dizem respeito ao passaporte e ao viajante, e não ao país que emitiu o passaporte.`,
        },
        {
          note: `O eVisitor e a SmartGate são duas coisas diferentes. O visto permite embarcar e entrar no país; a SmartGate é apenas a forma como o passaporte é controlado. Utilizar a porta não altera as condições do visto.`,
        },
        { h2: "O Incoming Passenger Card continua a ser exigido" },
        {
          p: `A maioria dos passageiros tem de preencher um cartão de chegada em papel, o Incoming Passenger Card (IPC). É distribuído no avião ou no terminal e tem de ser preenchido em inglês. A ABF publica cartões de exemplo traduzidos em várias línguas para ajudar a compreender as perguntas, mas o cartão que se entrega é respondido em inglês.`,
        },
        {
          p: `À saída, entrega-se o talão da SmartGate e o Incoming Passenger Card a um agente da Border Force ou do controlo de biossegurança. A Australia Travel Declaration é uma alternativa digital: segundo a ABF (situação a 15 de novembro de 2026), o seu formulário online só está disponível para voos que chegam ao Western Sydney International Airport; quem chega a outro aeroporto australiano não o deve preencher. Consulte a página da ABF relativa ao seu aeroporto de chegada.`,
        },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Línguas nos ecrãs" },
        {
          p: `Os ecrãs das SmartGates de chegada estão em inglês, com ${F.smartgateArrivalLanguages} outras línguas à escolha, entre as quais alemão, neerlandês, francês, italiano, espanhol, coreano e chinês simplificado e tradicional. As SmartGates de partida apresentam inglês, japonês, coreano e mandarim.`,
        },
        { h2: "À partida" },
        {
          p: `Todos os viajantes com um passaporte válido de leitura ótica podem utilizar as SmartGates de partida. Isto não se aplica a quem viaja com alguém que precise de ajuda para seguir as instruções – por exemplo, um bebé ou uma criança pequena.`,
        },
        { source: { label: "Australian Border Force (ABF) — Quem pode utilizar as SmartGates de chegada", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/arrivals/who-can-use-smartgates" } },
        { source: { label: "Australian Border Force (ABF) — SmartGates à partida", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgate/departures" } },
        { source: { label: "Australian Border Force (ABF) — Incoming Passenger Card", url: "https://www.abf.gov.au/entering-and-leaving-australia/crossing-the-border/at-the-border/incoming-passenger-card-(ipc)" } },
      ],
      faq: [
        {
          q: "Os cidadãos portugueses podem utilizar a SmartGate?",
          a: `A ABF não publica uma lista de nacionalidades. As SmartGates de chegada estão abertas a viajantes com passaporte válido que tenham pelo menos ${F.smartgateMinAge} anos e ${F.smartgateMinHeight} de altura; a ABF está atualmente a testar as portas para todos os passaportes.`,
        },
        {
          q: "Preciso do Incoming Passenger Card se utilizar a SmartGate?",
          a: "Sim. Entrega o talão da SmartGate juntamente com o Incoming Passenger Card preenchido à saída. O cartão tem de ser preenchido em inglês.",
        },
        {
          q: "Uma criança de cinco anos pode utilizar a SmartGate?",
          a: `Não. Para utilizar as SmartGates de chegada, o viajante tem de ter pelo menos ${F.smartgateMinAge} anos. As famílias com crianças mais novas são atendidas por um agente.`,
        },
      ],
    },
    {
      slug: "liquidos-bagagem-de-mao",
      enSlug: "airport-security-liquids",
      added: ADDED,
      title: `Líquidos em voos a partir da Austrália: a regra dos ${F.lagsContainer} e o limite de pós`,
      description: `Voos internacionais a partir da Austrália: líquidos, aerossóis e géis em recipientes até ${F.lagsContainer}, num saco transparente. Os pós também têm limites.`,
      checked: CHECKED,
      practical: true,
      related: ["reembolso-de-impostos-trs", "levar-medicamentos", "chegar-a-australia"],
      blocks: [
        {
          p: `A Austrália limita os líquidos, aerossóis, géis e certos pós na bagagem de mão em voos internacionais. Os limites não se aplicam à bagagem de porão nem à maioria dos voos domésticos.`,
        },
        { h2: "Quando se aplicam os limites" },
        {
          ul: [
            "Quando sai da Austrália num voo internacional",
            "Quando faz escala na Austrália entre dois outros países",
            "No troço doméstico de um voo que parte de um terminal internacional na Austrália",
            "Antes de embarcar num voo para a Austrália, na última escala antes da Austrália",
          ],
        },
        { h2: "Líquidos, aerossóis e géis" },
        {
          ul: [
            `Cada recipiente pode conter no máximo ${F.lagsContainer} (ou 100 g) – um recipiente maior não é permitido, mesmo que esteja apenas parcialmente cheio`,
            `Todos os recipientes têm de caber num saco de plástico transparente e refechável cujos quatro lados somem no máximo ${F.lagsBagPerimeterCm} cm (por exemplo, 20 × 20 cm)`,
            "Um saco por pessoa; pode transportar sacos para pessoas a seu cargo, incluindo crianças",
            "Os aerossóis têm de ter tampa ou trava",
          ],
        },
        {
          p: `Pastas para barrar e alimentos moles contam como líquidos ou géis. A lista oficial menciona Vegemite, manteiga de amendoim, mel e iogurte – lembranças que os viajantes muitas vezes perdem no controlo.`,
        },
        { h2: "Pós" },
        {
          p: `Os pós inorgânicos – por exemplo sal, esfoliantes de sal, areia e alguns pós de talco – têm de estar em recipientes de no máximo ${F.powderLimit}, e a quantidade total por pessoa não pode exceder ${F.powderLimit}. Os pós orgânicos, como leite em pó para bebé, café, proteína em pó, farinha, especiarias e açúcar, não têm limite. Poderá ter de apresentar os pós separadamente no controlo.`,
        },
        { h2: "Exceções" },
        {
          ul: [
            "Produtos para bebé em quantidade razoável",
            "Medicamentos sujeitos e não sujeitos a receita médica de que precise durante o voo – poderá ter de apresentar um comprovativo, como uma declaração médica",
            "Dispositivos e equipamento médicos",
          ],
        },
        { h2: "Duty-free" },
        {
          p: `Os líquidos duty-free comprados no aeroporto têm de permanecer no saco selado e inviolável em que foram embalados, juntamente com o recibo de compra.`,
        },
        { source: { label: "Department of Home Affairs (TravelSECURE) — O que pode e não pode levar", url: "https://www.homeaffairs.gov.au/about-us/what-we-do/travelsecure/security-screening-at-airports/what-you-can-and-cant-bring" } },
      ],
      faq: [
        {
          q: "Os limites de líquidos aplicam-se também aos voos domésticos na Austrália?",
          a: "Na maioria dos voos domésticos, não. Aplicam-se, porém, ao troço doméstico de um voo que parte de um terminal internacional.",
        },
        {
          q: "Posso levar um frasco de Vegemite na bagagem de mão?",
          a: `Só num recipiente de no máximo ${F.lagsContainer}, dentro do saco de líquidos. Frascos maiores devem ir na bagagem de porão.`,
        },
        {
          q: "O leite em pó para bebé tem limite?",
          a: "O leite em pó para bebé é um pó orgânico e não tem limite. Os produtos para bebé em quantidade razoável estão isentos dos limites de líquidos.",
        },
      ],
    },
    {
      slug: "dinheiro-e-gorjetas",
      enSlug: "money-and-tipping",
      added: ADDED,
      title: "Dinheiro na Austrália: numerário, sobretaxas de cartão, GST e gorjetas",
      description: `Os preços incluem ${F.gstPercent} % de GST, as sobretaxas de cartão são proibidas desde 1 de outubro de 2026 e a gorjeta é facultativa. Numerário a partir de ${F.cashReportThreshold} tem de ser declarado.`,
      checked: CHECKED,
      practical: true,
      related: ["reembolso-de-impostos-trs", "telemovel-e-cartao-sim", "feriados-australia"],
      blocks: [
        {
          p: `Na Austrália paga-se em dólares australianos (AUD). Há algumas regras que convém conhecer antes de pagar – uma delas mudou recentemente.`,
        },
        { h2: "O preço na etiqueta inclui o imposto" },
        {
          p: `O Goods and Services Tax (GST, comparável ao IVA) é de ${F.gstPercent} %, e as lojas têm de indicar um preço total com GST incluído. O que vê é o que paga na caixa.`,
        },
        { h2: "Fim das sobretaxas de cartão" },
        {
          p: `Desde 1 de outubro de 2026, as lojas deixaram de poder cobrar uma sobretaxa por pagamentos com cartões Visa, Mastercard, American Express ou eftpos – sejam de crédito, de débito ou pré-pagos. Antes dessa data, muitos cafés e táxis acrescentavam uma percentagem aos pagamentos com cartão. Se ainda lhe for cobrada uma sobretaxa de cartão, vale a pena perguntar porquê.`,
        },
        {
          note: "As sobretaxas de fim de semana e de feriado são outra coisa e continuam a ser permitidas – alguns cafés e restaurantes cobram um acréscimo aos domingos e feriados. Além disso, o seu próprio banco pode cobrar uma comissão por utilização do cartão no estrangeiro; essa é uma questão entre si e o seu banco.",
        },
        { h2: "Gorjetas" },
        {
          p: `Segundo a Tourism Australia, a gorjeta é facultativa e não é esperada na maioria dos locais. Em restaurantes de gama alta, cerca de 10 % por um bom serviço é habitual. Não deixar gorjeta num café ou num táxi não ofende ninguém.`,
        },
        { h2: `Numerário a partir de ${F.cashReportThreshold} tem de ser declarado` },
        {
          p: `Não existe um limite para o montante de dinheiro que pode levar para dentro ou para fora da Austrália. Contudo, se transportar numerário e meios de pagamento como cheques de viagem, cheques ou vales postais – em qualquer moeda – num valor total de ${F.cashReportThreshold} ou mais, tem de o declarar à entrada e à saída.`,
        },
        {
          ul: [
            "Declare-o online antes do controlo aduaneiro através do formulário da AUSTRAC e guarde a confirmação",
            "Se não puder utilizar o formulário online, obtém um formulário em papel junto da Border Force ou da polícia",
            "A pergunta 5 do Incoming Passenger Card pede a mesma informação",
            "A declaração é gratuita. Dividir o numerário entre vários viajantes para ficar abaixo do limiar é ilegal",
          ],
        },
        { source: { label: "AUSTRAC — Transportar dinheiro através de fronteiras internacionais", url: "https://www.austrac.gov.au/individuals/moving-money-across-international-borders" } },
        { source: { label: "ACCC — Sobretaxas de cartão (card surcharges)", url: "https://www.accc.gov.au/consumers/pricing/card-surcharges" } },
        { source: { label: "Tourism Australia — Factos essenciais sobre a Austrália", url: "https://www.australia.com/en/facts-and-planning/about-australia/key-facts-about-australia.html" } },
      ],
      faq: [
        {
          q: `É proibido levar ${F.cashReportThreshold} ou mais para a Austrália?`,
          a: `Não. Não existe limite. Os montantes a partir de ${F.cashReportThreshold} em numerário e meios de pagamento equiparados têm apenas de ser declarados.`,
        },
        {
          q: "As lojas ainda podem cobrar uma sobretaxa por pagamento com cartão?",
          a: `Para cartões Visa, Mastercard, American Express e eftpos, já não desde 1 de outubro de 2026. As sobretaxas de fim de semana e de feriado são outra coisa e continuam a ser permitidas.`,
        },
        {
          q: "Devo dar gorjeta na Austrália?",
          a: "É facultativo. Em restaurantes de gama alta, cerca de 10 % é habitual; noutros locais não é esperado.",
        },
      ],
    },
    {
      slug: "reembolso-de-impostos-trs",
      enSlug: "tourist-refund-scheme",
      added: ADDED,
      title: `Tourist Refund Scheme (TRS): recuperar o GST à saída (a partir de ${F.trsMinSpend})`,
      description: `A partir de ${F.trsMinSpend} num só comerciante, nos ${F.trsDays} dias anteriores à partida, com os artigos consigo; pedido no aeroporto até ${F.trsCutoffMinutes} minutos antes do voo.`,
      checked: CHECKED,
      practical: true,
      related: ["dinheiro-e-gorjetas", "liquidos-bagagem-de-mao", "chegar-a-australia"],
      blocks: [
        {
          p: `Os visitantes podem recuperar o GST – e, no caso do vinho, a Wine Equalisation Tax (WET) – sobre artigos que compram na Austrália e levam consigo à saída. O Tourist Refund Scheme (TRS) é gerido pela Australian Border Force no aeroporto, no dia da partida.`,
        },
        { h2: "Os requisitos" },
        {
          ul: [
            `Gastou ${F.trsMinSpend} ou mais (GST incluído) numa única empresa – um único ABN (número de empresa australiano). Podem ser várias faturas da mesma empresa`,
            `Comprou os artigos nos ${F.trsDays} dias anteriores à sua partida`,
            "Tem as faturas fiscais originais (tax invoices). As faturas a partir de AUD 1,000 têm de indicar o seu nome",
            "Leva os artigos consigo à saída – não podem ser enviados por correio ou transporte de mercadorias",
          ],
        },
        { h2: "Pedido no aeroporto" },
        {
          p: `No dia da partida, apresente o passaporte, o cartão de embarque, os artigos e as faturas originais no balcão do TRS, até ${F.trsCutoffMinutes} minutos antes da hora prevista de partida. A ABF recomenda estar lá ${F.trsArriveMinutes} minutos antes da partida, porque as filas podem ser longas nas horas de maior movimento.`,
        },
        {
          ul: [
            "Não é possível fazer o pedido online, antes do dia da partida nem num aeroporto doméstico",
            "Não há reembolso em numerário – o dinheiro é creditado num cartão de crédito (Amex, Diners, JCB, Mastercard, UnionPay ou Visa) ou numa conta bancária australiana, normalmente no prazo de 60 dias",
            "A aplicação oficial do TRS guarda os seus dados e faturas num código QR para agilizar a fila; não substitui o pedido presencial",
          ],
        },
        { h2: "O que não é reembolsado" },
        {
          ul: [
            "Serviços – alojamento, excursões, táxis, aluguer de automóveis",
            "Artigos consumidos total ou parcialmente na Austrália, incluindo comida, bebidas, perfume e suplementos alimentares",
            "Bebidas alcoólicas que não sejam vinho com menos de 22 % de álcool, bem como tabaco",
            "Cartões-presente e vales, bem como artigos que mande enviar para casa",
          ],
        },
        { source: { label: "Australian Border Force (ABF) — Tourist Refund Scheme", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme" } },
        { source: { label: "Australian Border Force (ABF) — Fazer o pedido", url: "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme/making-the-claim" } },
      ],
      faq: [
        {
          q: `Posso somar recibos de lojas diferentes para chegar a ${F.trsMinSpend}?`,
          a: `Não. Os ${F.trsMinSpend} têm de ser gastos numa única empresa (o mesmo ABN), mas podem estar repartidos por várias faturas dessa empresa.`,
        },
        {
          q: "Posso receber o reembolso em numerário?",
          a: "Não. Os reembolsos são creditados num cartão de crédito ou numa conta bancária australiana.",
        },
        {
          q: "Até quando posso fazer o pedido?",
          a: `Até ${F.trsCutoffMinutes} minutos antes da hora prevista de partida. A ABF recomenda estar no balcão do TRS ${F.trsArriveMinutes} minutos antes da partida.`,
        },
      ],
    },
    {
      slug: "saude-para-visitantes",
      enSlug: "healthcare-for-visitors",
      added: ADDED,
      title: "Custos médicos na Austrália: Portugal não tem acordo de saúde com a Austrália",
      description: `Portugal não tem acordo de cuidados de saúde recíprocos com a Austrália – os tratamentos são pagos pelo próprio. Só existem acordos com ${F.rhcaCountries} países.`,
      checked: CHECKED,
      practical: true,
      related: ["levar-medicamentos", "numeros-de-emergencia", "chegar-a-australia"],
      blocks: [
        {
          p: "O essencial primeiro: Portugal não tem com a Austrália um Reciprocal Health Care Agreement (RHCA, acordo de cuidados de saúde recíprocos). Quem viaja a partir de Portugal paga na totalidade os custos de hospital, ambulância e médico – a menos que tenha seguro. Por isso, convém contratar um seguro de viagem que cubra despesas médicas no estrangeiro.",
        },
        {
          note: "O Department of Home Affairs di-lo claramente na página do eVisitor: o viajante é pessoalmente responsável por todos os seus custos de saúde na Austrália, e o departamento recomenda ter um seguro de saúde.",
        },
        {
          p: "O sistema público de saúde da Austrália, o Medicare, destina-se aos residentes. Os visitantes pagam o seu tratamento – exceto se o seu país tiver um RHCA com a Austrália.",
        },
        { h2: `Os ${F.rhcaCountries} países com acordo` },
        {
          p: "Bélgica, Finlândia, Irlanda, Itália, Malta, Países Baixos, Nova Zelândia, Noruega, Eslovénia, Suécia e Reino Unido.",
        },
        {
          note: "Portugal não consta desta lista. Também não têm acordo, entre outros, a Alemanha, a França, a Espanha, a Áustria, a Suíça, a Coreia do Sul, a China e Taiwan. Os visitantes destes países suportam todos os custos de hospital, ambulância e médico, se não tiverem seguro.",
        },
        { h2: "O que o acordo cobre (apenas para os países com acordo)" },
        {
          ul: [
            "Tratamento clinicamente necessário fora do hospital (por exemplo, no médico de família, GP)",
            "Tratamento clinicamente necessário como doente público num hospital público, em internamento e em ambulatório",
            "Alguns medicamentos sujeitos a receita médica através do PBS (Pharmaceutical Benefits Scheme), à taxa geral",
          ],
        },
        {
          p: "Os visitantes da Irlanda (e da Nova Zelândia) estão cobertos apenas para tratamento em hospital público e medicamentos do PBS – não para consultas médicas. Não se inscrevem no Medicare e têm de pedir ao pessoal do hospital ou da farmácia que os trate ao abrigo do acordo.",
        },
        { h2: "O que não cobre" },
        {
          ul: [
            "Tratamento como doente privado, em hospital público ou privado",
            "Viajar para a Austrália com o objetivo de receber tratamento",
            "Tudo o que não seja clinicamente necessário",
          ],
        },
        { h2: "Durante quanto tempo vale a cobertura" },
        {
          ul: [
            "Itália e Malta: até 6 meses a contar da chegada ou até ao termo do visto, se for anterior",
            "Reino Unido e Irlanda: até ao termo do visto",
            "Países Baixos, Bélgica, Noruega e Eslovénia: até ao termo do seguro nacional, do Cartão Europeu de Seguro de Doença (EHIC) ou do visto – o que ocorrer primeiro",
          ],
        },
        { h2: "Inscrição no Medicare" },
        {
          p: "Os visitantes dos países com acordo (exceto a Irlanda e a Nova Zelândia) inscrevem-se no Medicare e recebem um cartão Medicare amarelo. Para isso precisam do passaporte, do visto e de um comprovativo da sua cobertura no país de origem – normalmente o Cartão Europeu de Seguro de Doença (EHIC; GHIC para residentes no Reino Unido) ou o cartão nacional de seguro de saúde. Quem está pouco tempo na Austrália e não precisa de tratamento não tem de se inscrever. Os tratamentos anteriores à inscrição podem ainda assim ficar cobertos após a inscrição.",
        },
        { source: { label: "Services Australia — Reciprocal Health Care Agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" } },
        { source: { label: "Services Australia — Visitar a Austrália", url: "https://www.servicesaustralia.gov.au/visiting-australia" } },
        { source: { label: "Department of Home Affairs — eVisitor (subclass 651): seguro de saúde", url: F.officialUrl } },
      ],
      faq: [
        {
          q: "Portugal tem acordo de saúde com a Austrália?",
          a: "Não. Portugal não tem um Reciprocal Health Care Agreement com a Austrália. Os visitantes portugueses devem contratar um seguro de viagem que cubra despesas médicas.",
        },
        {
          q: "O seguro de saúde é obrigatório para o eVisitor?",
          a: "O Department of Home Affairs recomenda-o e sublinha que o viajante é pessoalmente responsável por todos os custos de saúde na Austrália. Verifique as condições do seu visto no VEVO ou na carta de concessão.",
        },
        {
          q: "Que países europeus têm acordo com a Austrália?",
          a: `No total, ${F.rhcaCountries} países: Bélgica, Finlândia, Irlanda, Itália, Malta, Países Baixos, Noruega, Eslovénia, Suécia e Reino Unido – e ainda a Nova Zelândia.`,
        },
      ],
    },
    {
      slug: "levar-medicamentos",
      enSlug: "bringing-medicines",
      added: ADDED,
      title: `Levar medicamentos para a Austrália: a regra dos ${F.medicineSupplyMonths} meses`,
      description: `Até ${F.medicineSupplyMonths} meses de tratamento para uso pessoal, na embalagem original, com receita ou declaração médica – e declarados. Alguns medicamentos são proibidos.`,
      checked: CHECKED,
      practical: true,
      related: ["saude-para-visitantes", "liquidos-bagagem-de-mao", "smartgate-australia"],
      blocks: [
        {
          p: `A Austrália permite aos viajantes levar medicamentos para uso pessoal sem autorização – ao abrigo da chamada „traveller's exemption“ (isenção para viajantes), desde que as respetivas condições sejam cumpridas. A isenção aplica-se também a um familiar próximo que viaje consigo.`,
        },
        { h2: "As condições" },
        {
          ul: [
            `Leve no máximo o equivalente a ${F.medicineSupplyMonths} meses de tratamento`,
            "Mantenha os medicamentos, sempre que possível, na embalagem original com o rótulo da farmácia",
            "Leve a receita ou uma declaração do seu médico que indique o nome do medicamento e a dosagem",
            "À chegada, declare todos os medicamentos à Australian Border Force",
            "Não dê nem venda os seus medicamentos a terceiros e leve o que sobrar consigo à saída",
          ],
        },
        { h2: "Analgésicos fortes, medicamentos para a PHDA e soníferos" },
        {
          p: "O Office of Drug Control esclarece que medicamentos sujeitos a receita médica como morfina, oxicodona, metadona, metilfenidato, Adderall e benzodiazepinas estão abrangidos pela traveller's exemption – com receita ou declaração médica. Qualquer medicamento com codeína, seja qual for a dosagem, também exige receita ou declaração médica.",
        },
        { h2: "Medicamentos que não pode levar" },
        {
          ul: [
            "Abortivos como a mifepristona (RU486)",
            "Ioimbe (ioimbina)",
            "Aminofenazona, aminopirina, dipirona (metamizol)",
            "Amigdalina (laetrile)",
          ],
        },
        {
          note: "O metamizol (dipirona) consta desta lista. Verifique a sua farmácia de viagem antes de fazer as malas.",
        },
        { h2: "Se ficar sem medicamentos" },
        {
          p: "Consulte um médico australiano (GP) para obter uma receita australiana. Mandar vir medicamentos de casa tem restrições: os medicamentos sujeitos a receita precisam de uma receita australiana válida, a encomenda não pode exceder 3 meses de tratamento, e os medicamentos controlados e os vapes não podem de todo ser enviados.",
        },
        { source: { label: "Therapeutic Goods Administration (TGA) — Entrar na Austrália com medicamentos", url: "https://www.tga.gov.au/resources/consumer-information-and-resources/travelling-medicines-and-medical-devices/entering-australia" } },
        { source: { label: "Office of Drug Control — Viajar para a Austrália com medicamentos", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" } },
        { source: { label: "TGA — Personal Importation Scheme", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/access-pathways/personal-importation-scheme" } },
      ],
      faq: [
        {
          q: "Que quantidade de medicamentos posso levar para a Austrália?",
          a: `Até ${F.medicineSupplyMonths} meses de tratamento, para uso pessoal ou de um familiar próximo que viaje consigo.`,
        },
        {
          q: "Posso levar os meus medicamentos para a PHDA?",
          a: "Medicamentos como o metilfenidato e o Adderall estão abrangidos pela traveller's exemption, desde que leve receita ou declaração médica e os declare.",
        },
        {
          q: "A minha família pode enviar-me medicamentos para a Austrália?",
          a: "Só em condições estritas. Os medicamentos sujeitos a receita precisam de uma receita australiana válida, e os medicamentos controlados não podem ser enviados.",
        },
      ],
    },
    {
      slug: "tabaco-vape-alcool",
      enSlug: "smoking-vaping-and-alcohol",
      added: ADDED,
      title: "Tabaco, vapes e álcool na Austrália: regras que os visitantes desconhecem",
      description: `Os vapes só se vendem em farmácias; os viajantes podem trazer ${F.vapeDevices} para tratamento próprio. Álcool a partir dos ${F.legalAge}, proibido fumar em espaços públicos fechados.`,
      checked: CHECKED,
      practical: true,
      related: ["conduzir-na-australia", "levar-medicamentos", "smartgate-australia"],
      blocks: [
        {
          p: `A Austrália regula os vapes (cigarros eletrónicos) como produtos terapêuticos e não como bens de consumo. Isto surpreende muitos visitantes – sobretudo os que, no seu país, compram vapes no supermercado ou no quiosque.`,
        },
        { h2: "Vapes" },
        {
          ul: [
            "Os vapes só são vendidos em farmácias aderentes. Tabacarias, lojas de vapes e quiosques não podem vender vapes, com ou sem nicotina",
            `Os adultos a partir dos ${F.legalAge} anos podem, em certos casos, comprar na farmácia vapes com no máximo 20 mg/mL de nicotina sem receita, onde a lei do estado o permita – com identificação, limitado a um mês de consumo e apenas nos sabores menta, mentol ou tabaco`,
            "Não pode encomendar vapes em sites estrangeiros para uso pessoal, nem mesmo com receita",
            "Alguns estados proíbem a posse de vapes com nicotina sem receita",
          ],
        },
        { h2: "Trazer vapes" },
        {
          p: `Os viajantes que chegam de avião ou de navio podem trazer até ${F.vapeDevices} vapes, ${F.vapeAccessories} acessórios (cartuchos, cápsulas ou pods) e ${F.vapeLiquid} de líquido. Segundo a TGA, têm de destinar-se ao tratamento do próprio viajante ou de uma pessoa a seu cargo no mesmo voo ou navio. Os agentes da Border Force podem apreender artigos que considerem uma importação não autorizada.`,
        },
        { h2: "Fumar" },
        {
          p: `É proibido vender tabaco a menores de ${F.legalAge} anos. Fumar em espaços públicos fechados é proibido em todos os estados e territórios – incluindo transportes públicos, escritórios, centros comerciais, cinemas e aeroportos. As regras para espaços exteriores, como esplanadas, praias e parques infantis, variam de estado para estado. A quantidade de tabaco isenta de direitos também é limitada.`,
        },
        { h2: "Álcool" },
        {
          ul: [
            `Pode comprar álcool ou beber num estabelecimento licenciado a partir dos ${F.legalAge} anos`,
            "Onde se pode beber ao ar livre é decidido pelos estados e municípios – muitos locais públicos são zonas sem álcool",
            `O limite de alcoolemia ao volante é uma concentração de álcool no sangue de ${BAC} (ou seja, 0,5 g/l) – e zero para condutores em aprendizagem e recém-encartados com carta provisória`,
          ],
        },
        { source: { label: "TGA — Vapes: informação para particulares", url: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" } },
        { source: { label: "Department of Health — Leis sobre tabaco na Austrália", url: "https://www.health.gov.au/topics/smoking-vaping-and-tobacco/about-smoking/laws-in-australia" } },
        { source: { label: "Department of Health — Leis sobre álcool na Austrália", url: "https://www.health.gov.au/topics/alcohol/about-alcohol/alcohol-laws-in-australia" } },
      ],
      faq: [
        {
          q: "Posso comprar um vape num quiosque na Austrália?",
          a: "Não. Os vapes só podem ser vendidos por farmácias aderentes. Os outros comerciantes estão proibidos de vender qualquer tipo de vape.",
        },
        {
          q: "Quantos vapes posso levar para a Austrália?",
          a: `Até ${F.vapeDevices} vapes, ${F.vapeAccessories} acessórios e ${F.vapeLiquid} de líquido – para tratamento próprio ou de uma pessoa a seu cargo que viaje consigo.`,
        },
        {
          q: "A partir de que idade se pode beber álcool na Austrália?",
          a: `A partir dos ${F.legalAge}. Para comprar álcool ou beber num estabelecimento licenciado, tem de ter pelo menos ${F.legalAge} anos.`,
        },
      ],
    },
    {
      slug: "numeros-de-emergencia",
      enSlug: "emergency-and-safety",
      added: ADDED,
      title: `Números de emergência na Austrália: ${F.emergency}, ${F.emergencyMobile} – e porque é que o 911 não funciona`,
      description: `${F.emergency} para polícia, bombeiros e ambulância; ${F.emergencyMobile} só por telemóvel. O 911 não é reencaminhado. Polícia sem urgência: ${F.policeAssistance}. Intérprete a pedido.`,
      checked: CHECKED,
      practical: true,
      related: ["saude-para-visitantes", "telemovel-e-cartao-sim", "conduzir-na-australia"],
      blocks: [
        {
          p: `O Triple Zero (${F.emergency}) é o número de emergência da Austrália para polícia, bombeiros e ambulância em situações de risco de vida ou urgentes. As chamadas são gratuitas – a partir de telefone fixo, telemóvel, telefone público ou telefone por satélite.`,
        },
        { h2: "Os números" },
        {
          ul: [
            `${F.emergency} — polícia, bombeiros, ambulância`,
            `${F.emergencyMobile} — funciona apenas a partir de telemóvel e liga ao mesmo serviço ${F.emergency}. Não tem prioridade sobre o ${F.emergency}`,
            `${F.policeAssistance} — Police Assistance Line, para assuntos policiais sem urgência`,
            `${F.ses} — State Emergency Service, para ajuda em cheias, tempestades e tsunamis quando não há perigo de vida`,
            `Não marque 911 – as chamadas para o 911 não são reencaminhadas para o ${F.emergency}`,
          ],
        },
        { h2: "Se não falar inglês" },
        {
          p: `Ligue para o ${F.emergency}, diga „police“, „fire“ ou „ambulance“ e mantenha-se em linha. Será providenciado um intérprete.`,
        },
        { h2: "Telemóvel e cobertura de rede" },
        {
          ul: [
            `Se a sua rede não tiver sinal, o telemóvel utiliza automaticamente outra rede disponível para chegar ao ${F.emergency} – mesmo sem cartão SIM`,
            `Se nenhuma rede tiver sinal, não consegue ligar para o ${F.emergency} por telemóvel. Grande parte do interior australiano (outback) não tem cobertura`,
            `Não é possível contactar o ${F.emergency} por SMS`,
            "Se a chamada não for estabelecida em cerca de 5 segundos, desligue e tente novamente",
          ],
        },
        {
          note: `As redes 3G da Austrália foram desligadas. Telemóveis 3G e alguns telemóveis 4G mais antigos – sobretudo os comprados no estrangeiro – podem não conseguir ligar para o ${F.emergency}. A entidade reguladora desaconselha testá-lo ligando para o ${F.emergency}; pergunte antes ao seu operador.`,
        },
        { source: { label: "Department of Infrastructure — Triple Zero (000)", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" } },
        { source: { label: "ACMA — Desativação da rede 3G", url: "https://www.acma.gov.au/3g-network-switch" } },
      ],
      faq: [
        {
          q: "O 911 funciona na Austrália?",
          a: `Não. As chamadas para o 911 não são reencaminhadas. Marque ${F.emergency} ou, a partir do telemóvel, ${F.emergencyMobile}.`,
        },
        {
          q: `Posso ligar para o ${F.emergency} sem cartão SIM australiano?`,
          a: `Sim, desde que alguma rede móvel tenha sinal. Para o ${F.emergency}, o telemóvel liga-se a qualquer rede disponível, mesmo sem SIM ativo.`,
        },
        {
          q: `Posso enviar um SMS para o ${F.emergency}?`,
          a: `Não. O ${F.emergency} não está acessível por SMS.`,
        },
      ],
    },
    {
      slug: "telemovel-e-cartao-sim",
      enSlug: "phones-and-sim-cards",
      added: ADDED,
      title: "Telemóvel e cartão SIM na Austrália: verificação de identidade e fim do 3G",
      description:
        "Cartão SIM pré-pago australiano só com verificação de identidade – é aceite um passaporte em seu nome. Confirme antes se o seu telemóvel suporta 4G/5G.",
      checked: CHECKED,
      practical: true,
      related: ["numeros-de-emergencia", "tomadas-e-voltagem", "dinheiro-e-gorjetas"],
      blocks: [
        {
          p: "Pode usar o seu tarifário habitual em roaming ou comprar um cartão SIM pré-pago australiano. Com um SIM local há duas diferenças em relação a muitos outros países: a verificação de identidade e o fim do 3G.",
        },
        { h2: "A verificação de identidade" },
        {
          p: "Por lei, ao ativar um serviço pré-pago, os operadores móveis têm de registar o seu nome, data de nascimento e morada e verificar a sua identidade. Um passaporte emitido em seu nome está entre os documentos aceites – não tem de ser um passaporte australiano. O documento não pode estar caducado.",
        },
        {
          p: "Os operadores podem também verificar a identidade de outras formas, por exemplo através da confirmação de documentos oficiais, de uma conta de cliente existente, de um pagamento com cartão ou de um serviço de identidade digital acreditado. A forma concreta – na loja ou online – é decidida por cada operador.",
        },
        { h2: "Verifique primeiro o seu telemóvel" },
        {
          p: `As redes 3G da Austrália foram desligadas. Os telemóveis apenas 3G deixaram de funcionar, e alguns telemóveis 4G que dependem do 3G para chamadas não conseguem telefonar nem contactar o número de emergência. Os mais afetados são os telemóveis 4G mais antigos e os aparelhos comprados no estrangeiro. Os operadores não podem ativar um telemóvel que verifiquem não conseguir ligar para o Triple Zero (${F.emergency}).`,
        },
        {
          ul: [
            "Antes de pagar, peça ao operador que confirme que o seu modelo funciona na rede 4G/5G dele e suporta chamadas VoLTE",
            `Não teste a chamada de emergência marcando ${F.emergency}`,
          ],
        },
        {
          note: "As regras de verificação de identidade nos serviços pré-pagos estão a ser revistas em 2026 pela entidade reguladora (ACMA). O essencial – uma verificação de identidade em que o passaporte é aceite – vigora há anos.",
        },
        { source: { label: "ACMA — Verificação de identidade em telemóveis pré-pagos", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" } },
        { source: { label: "Federal Register of Legislation — Identity Checks for Prepaid Mobile Carriage Services Determination 2017", url: "https://www.legislation.gov.au/F2017L00399/latest/text" } },
        { source: { label: "ACMA — Garantir que os telemóveis contactam o 000 após o fim do 3G", url: "https://www.acma.gov.au/ensuring-mobiles-can-reach-000-after-3g-shutdown" } },
      ],
      faq: [
        {
          q: "Posso comprar um cartão SIM australiano com passaporte português?",
          a: "Sim. Um passaporte emitido em seu nome é um documento de identificação aceite para ativar um serviço pré-pago. Não pode estar caducado.",
        },
        {
          q: "O meu telemóvel de Portugal funciona na Austrália?",
          a: `A maioria dos telemóveis mais recentes funciona, mas as redes 3G foram desligadas. Telemóveis 4G mais antigos e alguns aparelhos comprados no estrangeiro podem não conseguir telefonar ou contactar o ${F.emergency} – peça ao operador que verifique o seu modelo.`,
        },
      ],
    },
    {
      slug: "tomadas-e-voltagem",
      enSlug: "power-plugs",
      added: ADDED,
      title: `Tomadas na Austrália: ficha tipo I e ${F.voltage} ${F.frequency}`,
      description: `A Austrália usa uma ficha com dois pinos chatos em forma de V invertido (tipo I) e ${F.voltage}, ${F.frequency}. Verifique a etiqueta do seu carregador.`,
      checked: CHECKED,
      practical: true,
      related: ["telemovel-e-cartao-sim", "dinheiro-e-gorjetas", "chegar-a-australia"],
      blocks: [
        {
          p: `Nas tomadas australianas encaixa uma ficha com dois pinos metálicos chatos em forma de V invertido, por vezes com um terceiro pino ao centro. A Tourism Australia chama-lhe „Type 1“; a nível internacional é geralmente designada por tipo I. As fichas europeias de pinos redondos não encaixam sem adaptador.`,
        },
        { h2: "Voltagem" },
        {
          p: `A tensão da rede é de ${F.voltage}, ${F.frequency} (a Tourism Australia indica também o intervalo 220–240 V). A maioria dos carregadores de telemóvel e de portátil está preparada para 100–240 V e funciona apenas com um adaptador de ficha. Verifique a etiqueta: se não abranger 230 V, precisa de um transformador de tensão, e não apenas de um adaptador.`,
        },
        { h2: "O que levar na mala" },
        {
          ul: [
            "Um adaptador de viagem para o tipo I ou um adaptador universal",
            "Um transformador de tensão apenas para aparelhos que não estejam preparados para 230 V",
          ],
        },
        { source: { label: "Tourism Australia — Conselhos úteis para a sua viagem à Austrália", url: "https://www.australia.com/en-us/facts-and-planning/about-australia/useful-tips.html" } },
        { source: { label: "Tourism Australia — A lista de bagagem definitiva para a Austrália", url: "https://www.australia.com/en/facts-and-planning/planning-tools/ultimate-australia-packing-list.html" } },
      ],
      faq: [
        {
          q: "Preciso de adaptador na Austrália?",
          a: "Sim, se as suas fichas não forem do tipo australiano com dois pinos chatos em V invertido. As fichas europeias de pinos redondos precisam de adaptador.",
        },
        {
          q: "Preciso de transformador de tensão?",
          a: `Só para aparelhos que não estejam preparados para ${F.voltage}. Os carregadores com a indicação 100–240 V funcionam apenas com um adaptador.`,
        },
      ],
    },
    {
      slug: "feriados-australia",
      enSlug: "public-holidays",
      added: ADDED,
      title: "Feriados na Austrália 2026–2027: datas por estado",
      description:
        "Cada estado define os seus próprios feriados. Que datas valem em todo o país, quais variam e o que isso significa para a sua viagem.",
      checked: CHECKED,
      practical: true,
      related: ["dinheiro-e-gorjetas", "conduzir-na-australia", "chegar-a-australia"],
      blocks: [
        {
          p: `Não existe uma lista nacional única. Cada estado e território define os seus feriados e decide se há um dia de compensação quando um feriado calha num fim de semana. As datas abaixo provêm do Fair Work Ombudsman, a entidade federal de fiscalização laboral.`,
        },
        { h2: "Feriados restantes em 2026" },
        {
          ul: [
            "Sex 25 de dezembro — Christmas Day (Natal, em todo o país)",
            "Sáb 26 de dezembro — Boxing Day (dia seguinte ao Natal; na South Australia: Proclamation Day holiday)",
            "Seg 28 de dezembro — feriado adicional pelo Boxing Day na maioria dos estados e territórios; na Tasmânia, o próprio Boxing Day calha nesta segunda-feira",
          ],
        },
        { h2: "2027: datas que valem em todo o país" },
        {
          ul: [
            "Sex 1 de janeiro — New Year's Day (Ano Novo)",
            "Ter 26 de janeiro — Australia Day",
            "Sex 26 de março — Good Friday (Sexta-feira Santa)",
            "Seg 29 de março — Easter Monday (Segunda-feira de Páscoa)",
            "Sáb 25 de dezembro — Christmas Day, com a seg 27 de dezembro como feriado adicional",
          ],
        },
        { h2: "2027: onde os estados divergem" },
        {
          ul: [
            "O Sábado de Aleluia (27 de março) e o Domingo de Páscoa (28 de março) não constam para a Tasmânia; a Western Australia não inclui o Sábado de Aleluia",
            "O Anzac Day calha no domingo, 25 de abril. NSW e WA acrescentam a segunda-feira, 26 de abril; ACT, NT e Queensland assinalam-no na segunda-feira, 26 de abril; SA, Tasmânia e Victoria mantêm o domingo",
            "O King's Birthday é, na maioria dos estados, na segunda-feira, 14 de junho – mas na Western Australia é na segunda-feira, 27 de setembro, e em Queensland na segunda-feira, 4 de outubro",
            "O Labour Day calha, consoante o estado, em março (WA, Victoria, Tasmânia), em maio (Queensland, NT) ou em outubro (NSW, ACT, SA)",
            "O Boxing Day é no domingo, 26 de dezembro, com a terça-feira, 28 de dezembro, como dia adicional na maioria dos locais; na Tasmânia, o Boxing Day calha na terça-feira, 28 de dezembro",
          ],
        },
        {
          note: "As datas de 2027 correspondem à publicação antecipada do Fair Work Ombudsman. A sexta-feira antes da AFL Grand Final em Victoria ainda não está definida. Alguns feriados regionais ou válidos apenas numa cidade (por exemplo, os Show Days) não constam desta lista.",
        },
        { h2: "O que isto significa para os visitantes" },
        {
          p: "Os bancos e os serviços públicos fecham. Nas cidades, muitas lojas, cafés e restaurantes estão abertos, por vezes com uma sobretaxa de feriado na conta. Os transportes públicos funcionam geralmente com horário reduzido. Os fins de semana prolongados e as férias de verão, do Natal a janeiro, são épocas altas de viagem para os australianos – reserve alojamento e automóvel de aluguer com antecedência.",
        },
        { source: { label: "Fair Work Ombudsman — Feriados 2026", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays" } },
        { source: { label: "Fair Work Ombudsman — Feriados 2027", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" } },
      ],
      faq: [
        {
          q: "O King's Birthday é no mesmo dia em toda a Austrália?",
          a: "Não. A maioria dos estados assinala-o na segunda segunda-feira de junho, mas a Western Australia no final de setembro e Queensland no início de outubro.",
        },
        {
          q: "O Boxing Day é feriado em todo o país?",
          a: "Sim, embora na South Australia se chame Proclamation Day holiday e, quando calha num fim de semana, o dia de compensação varie consoante o estado.",
        },
      ],
    },
    {
      slug: "conduzir-na-australia",
      enSlug: "driving-in-australia",
      added: ADDED,
      title: "Conduzir na Austrália com carta de condução estrangeira: regras por estado",
      description: `Cada estado tem as suas regras: NSW permite até ${F.driveNswMonths} meses com carta estrangeira, o NT ${F.driveNtMonths}. Se a carta não estiver em inglês: tradução ou IDP.`,
      checked: CHECKED,
      practical: true,
      related: ["feriados-australia", "numeros-de-emergencia", "tabaco-vape-alcool"],
      blocks: [
        {
          p: `Na Austrália conduz-se pela esquerda. Nas rotundas circula-se no sentido dos ponteiros do relógio e dá-se prioridade aos veículos que vêm da direita. Os limites de velocidade são em km/h: 50 km/h dentro das localidades, salvo sinalização em contrário, geralmente 100 km/h nas outras estradas e até 110 km/h em algumas autoestradas.`,
        },
        { h2: "As cartas de condução são da competência dos estados" },
        {
          p: "Não existe uma regra nacional única para visitantes. Cada estado e território decide durante quanto tempo os visitantes podem conduzir com uma carta estrangeira e o que têm de levar consigo. Verifique as regras de cada estado onde vai conduzir – uma viagem de estrada pode atravessar vários.",
        },
        {
          ul: [
            `New South Wales: turistas e visitantes temporários podem conduzir com uma carta estrangeira válida até ${F.driveNswMonths} meses`,
            `Victoria: permitido se viver e conduzir em Victoria há menos de ${F.driveNswMonths} meses, contados a partir da primeira chegada`,
            `Northern Territory: até ${F.driveNtMonths} meses para visitantes e novos residentes`,
            "Queensland, Western Australia, South Australia, Tasmânia e ACT: os visitantes podem conduzir com uma carta estrangeira válida; as páginas oficiais não indicam um prazo fixo para visitantes",
          ],
        },
        {
          note: "Os prazos de três meses que poderá encontrar para Queensland, NSW, WA e ACT aplicam-se a cidadãos australianos e titulares de vistos permanentes ou de residência, e não a turistas.",
        },
        { h2: "Se a sua carta de condução não estiver em inglês" },
        {
          p: "Leve consigo uma tradução para inglês da sua carta de condução ou uma Licença Internacional de Condução (IDP, International Driving Permit), juntamente com a própria carta. Os pormenores variam: o Northern Territory aconselha obter uma IDP antes da viagem ou uma tradução oficial feita por um tradutor autorizado do NT; Queensland exige que se leve uma tradução reconhecida para inglês. Uma IDP nunca substitui a carta de condução nacional – leve ambas.",
        },
        { h2: "Antes de arrancar" },
        {
          ul: [
            "Leve sempre a carta de condução consigo quando conduzir",
            "A carta tem de estar válida e abranger a categoria do veículo que conduz",
            `O limite de alcoolemia é uma concentração de álcool no sangue de ${BAC} (ou seja, 0,5 g/l)`,
            "As distâncias entre localidades são grandes – planeie paragens para abastecer e descansar",
          ],
        },
        { source: { label: "Transport for NSW — Visitantes do estrangeiro", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/driver-and-rider-licences/visiting-or-moving-to-nsw/visiting-from-overseas-or-interstate" } },
        { source: { label: "VicRoads — Conduzir com carta estrangeira", url: "https://www.vicroads.vic.gov.au/licences/convert-your-licence/driving-with-your-overseas-licence" } },
        { source: { label: "Queensland Government — Conduzir em Queensland com carta estrangeira", url: "https://www.qld.gov.au/transport/licensing/driver-licensing/overseas/driving" } },
        { source: { label: "NT Government — Regras de condução para visitantes", url: "https://nt.gov.au/driving/licence/new-nt-residents-and-visitors/driver-licence-rules-for-new-nt-residents-and-visiting-drivers" } },
        { source: { label: "Tourism Australia — Conduzir na Austrália", url: "https://www.australia.com/en/facts-and-planning/getting-around/driving-in-australia.html" } },
      ],
      faq: [
        {
          q: "Preciso de Licença Internacional de Condução na Austrália?",
          a: "Se a sua carta estiver em inglês, em regra não. Caso contrário, leve uma tradução para inglês ou uma IDP juntamente com a carta. A regra exata depende do estado.",
        },
        {
          q: "Durante quanto tempo posso conduzir com a minha carta de condução portuguesa?",
          a: `Depende do estado: até ${F.driveNswMonths} meses em NSW, com estadia inferior a ${F.driveNswMonths} meses em Victoria, até ${F.driveNtMonths} meses no NT. Os outros estados não indicam um prazo fixo para visitantes.`,
        },
      ],
    },
    /* ── Páginas acrescentadas em 2026-11-15 (em inglês: major-airports / public-transport). Verificadas a 15 de novembro de 2026. ── */
    {
      slug: "aeroportos-australia",
      enSlug: "major-airports",
      added: ADDED,
      title: "Chegar aos aeroportos de Sydney, Melbourne e Brisbane: o que dizem os operadores",
      description:
        "Do terminal internacional até à cidade: Sydney, Melbourne, Brisbane e Western Sydney International – segundo os aeroportos e as autoridades de transportes.",
      checked: CHECKED_NOV,
      practical: true,
      related: ["transportes-publicos", "smartgate-australia", "perguntas-na-fronteira", "chegar-a-australia"],
      blocks: [
        {
          p: `Seja qual for o aeroporto, os passos na fronteira são os mesmos: controlo de passaportes (SmartGate ou agente), depois bagagem, depois biossegurança e alfândega. A ABF descreve as SmartGates como portas que „use facial recognition technology and your passport to check your identity and process you through Passport Control“ – ou seja, utilizam o reconhecimento facial e o passaporte para verificar a identidade e encaminhar o viajante pelo controlo de passaportes. O que muda é o caminho até à cidade. Esta página reproduz apenas o que os operadores aeroportuários e as autoridades de transportes estaduais publicam.`,
        },
        { h2: "Sydney (SYD)" },
        {
          ul: [
            "Segundo o Sydney Airport, o aeroporto fica a 8 km do centro da cidade (CBD) e é servido por comboio, autocarro, táxi e serviços de transporte com motorista. Os voos internacionais utilizam o Terminal T1 International.",
            "As estações ferroviárias ficam por baixo dos terminais. Os comboios da linha T8 Airport & South circulam diariamente entre as 5h e a meia-noite.",
            "Nas estações do aeroporto é cobrada, além do bilhete, uma taxa de acesso à estação (station access fee) – pela empresa privada proprietária das estações. Esta taxa não conta para os limites máximos diários, semanais ou de sexta-feira/fim de semana do Opal.",
            `Entre a estação doméstica e a estação internacional do aeroporto, a taxa de acesso é de ${F.sydneyStationFeeDomIntl}, mais o bilhete. Para mudar entre o terminal doméstico e o internacional, a Transport for NSW indica o comboio T8 ou o autocarro da linha 420.`,
            `Se comprar ou carregar um cartão Opal numa estação do aeroporto, o montante mínimo é de ${F.opalAirportMinTopUp}. A transferência de 60 minutos do Opal não se aplica nas estações do Sydney Airport.`,
            "Os bilhetes de adulto podem ser pagos com um cartão de crédito ou de débito contactless, sem qualquer registo prévio.",
          ],
        },
        { source: { label: "Sydney Airport", url: "https://www.sydneyairport.com.au/" } },
        { source: { label: "Transport for NSW — Getting to and from Sydney Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-sydney-airport" } },
        { h2: "Western Sydney International (WSI)" },
        {
          p: `A Transport for NSW indica como data de abertura do aeroporto o domingo, 25 de outubro de 2026. Segundo a mesma entidade, não existem atualmente ligações ferroviárias diretas ao WSI. O autocarro gratuito WSI Link circula a cada ${F.wsiLinkEveryMinutes} minutos entre a estação de St Marys e o aeroporto, de domingo a quinta-feira das 4h30 à meia-noite, e às sextas e sábados das 4h30 à 1h. A linha do Sydney Metro para o aeroporto ainda está em construção, e no WSI não há tarifas fixas de táxi.`,
        },
        {
          p: "A Australian Border Force disponibiliza um formulário online para a Australia Travel Declaration que, segundo a ABF, está „only available for flights arriving at Western Sydney International Airport“ – ou seja, apenas para voos com chegada ao Western Sydney International Airport. Quem chega a outro aeroporto australiano não o deve preencher.",
        },
        {
          note: "Não conseguimos confirmar o funcionamento atual do WSI no próprio site do aeroporto. Informe-se junto da sua companhia aérea e do aeroporto antes da viagem.",
        },
        { source: { label: "Transport for NSW — Getting to and from Western Sydney International Airport", url: "https://transportnsw.info/travel-info/airport-travel/getting-to-from-western-sydney-international-airport-wsi" } },
        { source: { label: "Australian Border Force — Australia Travel Declaration", url: "https://www.abf.gov.au/entering-and-leaving-australia/australia-travel-declaration" } },
        { h2: "Melbourne (MEL)" },
        {
          ul: [
            "Segundo o Melbourne Airport, o aeroporto está ligado ao centro da cidade e à região envolvente por linhas regulares de autocarros públicos, pelo SkyBus e por autocarros regionais e fretados.",
            "De acordo com o aeroporto, o centro da cidade fica a cerca de 30 minutos de táxi. Não aceite ofertas de táxi fora das praças de táxis assinaladas nos Terminais 1, 2 e 4.",
          ],
        },
        { source: { label: "Melbourne Airport — Getting to and from the airport", url: "https://www.melbourneairport.com.au/getting-to-from-the-airport" } },
        { h2: "Brisbane (BNE)" },
        {
          ul: [
            "Depois de aterrar, dirija-se ao controlo de imigração e de passaportes, numa SmartGate ou junto de um agente.",
            "Cada passageiro recebe um talão de Passport Control, que apresenta aos agentes de biossegurança e alfândega antes de sair do terminal.",
            "O Brisbane Airport lembra que certos artigos têm de ser declarados no Incoming Passenger Card e que a omissão pode dar lugar a sanções.",
            "Para o Airtrain, suba de elevador ao Piso 3, saia do terminal e atravesse a ponte até à estação. Os comboios passam a cada 15 minutos nas horas de ponta e a cada 30 minutos nas restantes.",
            "Os táxis partem a qualquer hora da praça de táxis na via de chegadas, no Piso 2.",
          ],
        },
        { source: { label: "Brisbane Airport — International arrivals", url: "https://www.bne.com.au/passenger/passenger-information/international-arrivals" } },
        { source: { label: "Australian Border Force — SmartGates on arrival", url: "https://www.abf.gov.au/entering-and-leaving-australia/smartgates/arrivals" } },
        {
          note: "Não abordamos aqui Perth, Adelaide, Cairns, Gold Coast, Darwin, Hobart e Canberra, porque não conseguimos verificar as respetivas páginas oficiais. Consulte o site do operador de cada aeroporto.",
        },
      ],
    },
    {
      slug: "transportes-publicos",
      enSlug: "public-transport",
      added: ADDED,
      title: "Transportes públicos em Sydney, no sudeste de Queensland e em Perth: Opal, go card, SmartRider",
      description:
        "Cada cidade australiana tem o seu próprio sistema tarifário. Como pagam os visitantes em Sydney (Opal), no sudeste de Queensland (go card) e em Perth (SmartRider).",
      checked: CHECKED_NOV,
      practical: true,
      related: ["aeroportos-australia", "conduzir-na-australia", "dinheiro-e-gorjetas", "chegar-a-australia"],
      blocks: [
        {
          p: "Não existe na Austrália um cartão de transportes públicos válido em todo o país. Cada estado gere o seu próprio sistema com regras próprias, e um cartão de uma cidade não funciona noutra. Esta página aborda os três sistemas cujas páginas oficiais conseguimos verificar: Sydney e New South Wales, o sudeste de Queensland e Perth.",
        },
        { h2: "Sydney e NSW – Opal" },
        {
          ul: [
            "O Opal é o sistema de bilhética dos transportes públicos em Sydney, nas Blue Mountains, na Central Coast, no Hunter e na região de Illawarra.",
            "Valida-se a entrada e a saída (tap on, tap off) com um cartão Opal ou, na maioria das tarifas, com um cartão de crédito ou de débito contactless (American Express, Mastercard, Visa). Utilize o mesmo cartão ou dispositivo durante toda a viagem.",
            "Pagar por contactless custa o mesmo que a tarifa Opal e dá as mesmas vantagens do Opal.",
            "Sem cartão Opal nem pagamento contactless, precisa de um Opal Single Trip Ticket, disponível apenas para metro, comboio, ferry e metro ligeiro.",
            "Os adultos recebem um desconto de $2 por cada transbordo entre meios de transporte numa mesma viagem, e fora das horas de ponta as tarifas são 30 % mais baratas.",
            "Guarde os cartões separados na carteira: a Transport for NSW alerta para o „card clash“, em que o leitor regista o cartão errado.",
          ],
        },
        {
          note: "Nas estações do Sydney Airport é cobrada, além do bilhete, uma taxa de acesso à estação própria – veja a página sobre os aeroportos.",
        },
        { source: { label: "Transport for NSW — Opal", url: "https://transportnsw.info/tickets-fares/opal" } },
        { source: { label: "Transport for NSW — Fares", url: "https://transportnsw.info/tickets-fares/fares" } },
        { source: { label: "Transport for NSW — Contactless payments", url: "https://transportnsw.info/tickets-fares/contactless-payments" } },
        { h2: "Sudeste de Queensland – go card (Translink)" },
        {
          ul: [
            `Segundo a Translink, aplica-se em todas as linhas uma tarifa única de ${SEQ_FLAT_FARE} – independentemente da distância e do meio de pagamento.`,
            "O go card é válido em todos os autocarros, comboios (incluindo o Airtrain), ferries e elétricos da Translink na Grande Brisbane, Ipswich, Moreton Bay, Redlands, Sunshine Coast e Gold Coast. No Airtrain aplicam-se as tarifas do Airtrain.",
            "O pagamento contactless é aceite em todos os comboios, elétricos, ferries e autocarros do sudeste de Queensland.",
            `Se se esquecer de validar a entrada ou a saída, pode ser cobrada uma tarifa por defeito de ${F.seqDefaultFare}.`,
            "O Apple Pay, o Samsung Pay e o Google Pay contam como meios de pagamento diferentes do cartão físico associado – por isso, valide a entrada e a saída com o mesmo meio.",
            "A Translink afirma que nunca envia notificações de infração nem multas por SMS.",
          ],
        },
        { source: { label: "Translink — go card", url: "https://translink.com.au/tickets-and-fares/go-card" } },
        { source: { label: "Translink — Contactless payments", url: "https://translink.com.au/tickets-and-fares/contactless-payments" } },
        { h2: "Perth – SmartRider (Transperth)" },
        {
          ul: [
            "O SmartRider é o cartão recarregável da Transperth. Os cartões bancários contactless também são aceites, à tarifa normal em numerário; os descontos não se aplicam ao pagamento contactless.",
            "A tarifa Go Anywhere cobre viagens em toda a rede durante três horas, e as tarifas SmartRider e contactless são automaticamente limitadas a esse montante.",
            "Aos domingos, os titulares de SmartRider e os passageiros que pagam por contactless viajam gratuitamente.",
            "Nos autocarros da Transperth, os motoristas não aceitam numerário.",
            "A Transperth opera uma Airport Line até ao aeroporto.",
          ],
        },
        { source: { label: "Transperth — What is SmartRider", url: "https://www.transperth.wa.gov.au/SmartRider/What-is-SmartRider" } },
        { source: { label: "Transperth — Fares", url: "https://www.transperth.wa.gov.au/Tickets-Fares/Fares" } },
        {
          note: "Não abordados: Melbourne (myki) e Adelaide (metroCARD), porque não conseguimos ler as páginas oficiais, bem como tarifas que não conseguimos confirmar. Para estes casos, consulte o site da respetiva autoridade de transportes.",
        },
      ],
    },
  ],
};
