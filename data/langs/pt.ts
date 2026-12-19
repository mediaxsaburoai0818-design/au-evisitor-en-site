import { FACTS as F, type LangContent } from "./_schema";
const DECISION = "entre alguns minutos e alguns dias"; // = F.decisionTypical（表示用・ポルトガル語）

/**
 * ポルトガル語（/pt/・欧州ポルトガル語 pt-PT）。読者＝ポルトガルのパスポート保持者。
 *
 * ⚠️ 数値は F（data/facts.ts）から入れる。文中に直接書かない。
 * ⚠️ ポルトガルはeVisitorの対象36か国に含まれる（ETA 601のリストにも載るが、無料のeVisitorが正解）。
 *    「あなたは対象・無料」が前提（独/西/蘭/仏/伊と同じ型）。2026-12-19 に公式で確認。
 * ⚠️ ブラジル・アンゴラ・モザンビーク・カーボベルデ等のポルトガル語圏のパスポートは
 *    eVisitor にも ETA にも載っていない＝Visitor visa（subclass 600・有料・金額は書かない）。
 *    TOP（whatIs・比較表・lead）と申請系ページで明示し、誤誘導しない（es.ts の中南米の扱いと同じ）。
 * ⚠️ 二人称は você／非人称。ブラジル式の表現（celular・aplicativo 等）は使わない。
 */
export const pt: LangContent = {
  code: "pt",
  htmlLang: "pt-PT",
  label: "Português",
  audience: "Portugal",
  meta: {
    title: `eVisitor (subclass 651) para portugueses: gratuito para a Austrália`,
    description: `Os portugueses precisam do visto eVisitor (subclass 651) para a Austrália: gratuito, válido ${F.validMonths} meses, até ${F.stayMonths} meses por entrada. Peça-o apenas no site oficial.`,
  },
  header: {
    site: "Guia eVisitor",
    tagline: "Austrália · visto eVisitor (subclass 651)",
    official: "Site oficial",
  },
  hero: {
    eyebrow: "Austrália · eVisitor · subclass 651",
    h1Before: "Para os portugueses, o visto eVisitor é ",
    h1Highlight: "gratuito",
    h1After: "",
    lead: `Portugal faz parte dos ${F.eligibleCountries} países para os quais a Austrália prevê o visto eVisitor. As autoridades não cobram qualquer taxa: ${F.fee}. É válido ${F.validMonths} meses e permite estadias de até ${F.stayMonths} meses por entrada.`,
    ctaPrimary: "Pedir no site oficial",
    ctaSecondary: "Quanto custa realmente?",
    disclaimer: "Guia independente · sem ligação ao Governo australiano · atualizado a",
    imageAlt: "Costa australiana soalheira com água turquesa e areia dourada",
  },
  stats: [
    { v: F.fee, l: "Custo", s: "Sem taxa de pedido" },
    { v: `${F.validMonths} meses`, l: "Validade", s: "Entradas ilimitadas" },
    { v: `${F.stayMonths} meses`, l: "Estadia por entrada", s: "Turismo ou visita de negócios" },
    { v: F.eligibleCountries.toString(), l: "Países elegíveis", s: "Portugal está incluído" },
  ],
  whatIs: {
    h2: "O que é o visto eVisitor?",
    p1: "O eVisitor (subclass 651) é um verdadeiro visto de visitante para a Austrália, concedido por via eletrónica. Fica associado ao seu passaporte: não há vinheta nem carimbo. Abrange viagens de turismo e atividades de visita de negócios.",
    p2: `É válido ${F.validMonths} meses a contar da concessão, permite entradas ilimitadas e cada estadia pode durar até ${F.stayMonths} meses. Tem de estar fora da Austrália no momento do pedido e no momento da concessão. Atenção: o eVisitor destina-se a passaportes europeus. Quem fala português mas tem passaporte do Brasil, de Angola, de Moçambique, de Cabo Verde ou de outro país lusófono não pode pedi-lo.`,
  },
  features: [
    {
      h: "Um visto, não uma autorização de viagem",
      p: "Ao contrário, por exemplo, da NZeTA neozelandesa, o eVisitor é um visto propriamente dito. É concedido por via eletrónica e verificado automaticamente no check-in.",
    },
    {
      h: "Portugal é elegível",
      p: `Todos os Estados-Membros da UE, bem como o Reino Unido (apenas passaportes de British Citizen), a Islândia, a Noruega e a Suíça, estão entre os ${F.eligibleCountries} países elegíveis. Quem não tem um destes passaportes precisa, consoante a nacionalidade, da ETA ou do visto de visitante (subclass 600).`,
    },
    {
      h: "Gratuito, mas só no site oficial",
      p: `As autoridades não cobram nada. Se vir um preço para um eVisitor na internet, está a pagar pelo preenchimento do formulário, não pelo visto. Para comparação: a ETA para outros passaportes custa ${F.etaFee}.`,
    },
  ],
  eligibility: {
    h2: "Que visto corresponde a cada passaporte?",
    lead: "«Gratuito» aplica-se apenas ao eVisitor, e o eVisitor aplica-se apenas a passaportes europeus. É aqui que surgem quase todos os equívocos, incluindo entre falantes de português com passaporte brasileiro ou de um país africano de língua portuguesa.",
    th: ["O seu passaporte", "Visto", "Custo", "Onde se pede"],
    rows: [
      [
        `UE, Reino Unido (apenas British Citizen), Islândia, Noruega, Suíça e outros países europeus (${F.eligibleCountries} no total), incluindo Portugal`,
        "eVisitor (subclass 651)",
        F.fee,
        "Site do Department of Home Affairs (ImmiAccount)",
      ],
      [
        "Japão, EUA, Canadá, Singapura, Malásia, Coreia do Sul e outros",
        "ETA (subclass 601)",
        F.etaFee,
        "Apenas através da app oficial",
      ],
      [
        "Passaportes sem acesso a nenhum dos dois (entre eles Brasil, Angola, Moçambique, Cabo Verde e os restantes países lusófonos fora da Europa)",
        "Visto de visitante (subclass 600)",
        "pago",
        "Site do Department of Home Affairs",
      ],
    ],
    note: `A ETA não se pede no site, apenas através da app oficial, que lê o chip do passaporte. Com o eVisitor é o contrário: não há app, só o site. Verificado a 17 de agosto de 2026.`,
  },
  steps: {
    h2: "Como pedir o eVisitor",
    items: [
      {
        h: "Verifique o passaporte",
        p: "O seu passaporte português tem de estar válido no momento do pedido e deve cobrir a viagem prevista. O visto fica associado exatamente a esse passaporte.",
      },
      {
        h: "Faça o pedido fora da Austrália",
        p: "O pedido é feito no site do Department of Home Affairs, com uma conta ImmiAccount. Tem de estar fora da Austrália no momento do pedido e no momento da concessão.",
      },
      {
        h: "Declare saúde e registo criminal",
        p: "Vai declarar o seu estado de saúde e eventuais condenações. Os pedidos simples são decididos automaticamente; as respostas que exigem análise são a causa mais frequente de atrasos.",
      },
      {
        h: "Aguarde o e-mail de confirmação",
        p: `Muitos pedidos são decididos ${DECISION}, mas não há garantia. Faça o pedido antes de fazer reservas não reembolsáveis e guarde a confirmação junto dos seus documentos de viagem.`,
      },
    ],
    cta: "Começar na página oficial do eVisitor",
  },
  rules: {
    h2: "O que é permitido e o que não é",
    allowedH: "Permitido",
    allowed: [
      "Férias, visitas a familiares e amigos",
      "Atividades de visita de negócios: reuniões, negociações, conferências",
      `Estudos ou formação até ${F.studyMonths} meses`,
      "Entrar e sair as vezes que quiser durante a validade",
    ],
    deniedH: "Não permitido",
    denied: [
      "Trabalhar para um empregador australiano",
      `Estadias superiores a ${F.stayMonths} meses numa única entrada`,
      "Fazer o pedido estando na Austrália",
      "Vender bens ou serviços ao público",
    ],
  },
  border: {
    h2: "À chegada",
    p: "Leve o mesmo passaporte com que fez o pedido: o visto está associado a ele por via eletrónica e não há nada para imprimir. Nos grandes aeroportos, os viajantes elegíveis podem usar as SmartGates automáticas. A entrada é decidida no local pela Australian Border Force. A Austrália aplica com rigor as regras de biossegurança sobre alimentos e produtos vegetais e animais: em caso de dúvida, declare tudo.",
  },
  faq: {
    h2: "Perguntas frequentes",
    items: [
      {
        q: "O eVisitor é mesmo gratuito?",
        a: `Sim. O Department of Home Affairs não cobra taxa de visto nem taxa de serviço pelo eVisitor (subclass 651). Os sites comerciais que indicam um preço cobram o preenchimento do formulário, o que não é necessário.`,
      },
      {
        q: "Quanto tempo posso ficar na Austrália?",
        a: `Até ${F.stayMonths} meses por entrada. O visto em si é válido ${F.validMonths} meses a contar da concessão e permite entradas ilimitadas nesse período: pode entrar várias vezes, desde que cada estadia respeite o limite de ${F.stayMonths} meses.`,
      },
      {
        q: "Posso trabalhar com o eVisitor?",
        a: `Não. Não é permitido trabalhar para um empregador australiano. São permitidas atividades de visita de negócios, como reuniões, negociações e conferências, e pode estudar ou fazer formação até ${F.studyMonths} meses. O trabalho remunerado está excluído.`,
      },
      {
        q: "Posso fazer o pedido se já estiver na Austrália?",
        a: "Não. Tem de estar fora da Austrália tanto no momento do pedido como no da concessão. Se já estiver no país e quiser ficar mais tempo, precisa de outro visto.",
      },
      {
        q: "O eVisitor garante a entrada?",
        a: "Não. Autoriza a viagem para a Austrália. A entrada propriamente dita é decidida pela Australian Border Force à chegada.",
      },
      {
        q: "As crianças precisam do seu próprio eVisitor?",
        a: "Sim. Cada viajante precisa do seu próprio visto, incluindo bebés, e cada um com o seu próprio passaporte elegível.",
      },
      {
        q: "E se viajar com um segundo passaporte?",
        a: "O visto está associado ao passaporte com que fez o pedido. Se viajar com outro passaporte, tem de fazer um novo pedido. Leve sempre o passaporte que indicou no pedido. Quem tem dupla nacionalidade portuguesa e brasileira deve pedir o eVisitor com o passaporte português e viajar com ele: com o passaporte brasileiro, o eVisitor não está disponível.",
      },
    ],
  },
  cta: {
    h2: "Peça o seu eVisitor",
    p: "O pedido é gratuito e faz-se no site do Department of Home Affairs. Somos um guia independente e não podemos apresentar o pedido por si.",
    button: "Ir para a página oficial do eVisitor",
  },
  footer: {
    disclaimer:
      "Este é um guia independente. Não tem qualquer ligação ao Governo australiano nem ao Department of Home Affairs, e não apresentamos pedidos. O eVisitor é gratuito: peça-o sempre no site oficial.",
  },
  ui: {
    updated: "Atualizado",
    backToTop: "Voltar ao topo",
    languages: "Idioma",
    articles: "Mais temas",
    readMore: "Ler mais",
    updatedLabel: "17 de agosto de 2026",
  },
  pages: [
    {
      slug: "o-que-e-evisitor",
      title: "O que é o visto eVisitor (subclass 651)?",
      description:
        "O eVisitor é um verdadeiro visto, não uma autorização de viagem. Quem o pode obter, o que permite e onde estão os limites.",
      added: "2026-12-19",
      blocks: [
        { h2: "Um visto, não um equivalente ao ESTA" },
        {
          p: "O eVisitor (subclass 651) é um visto de visitante australiano de pleno direito, concedido por via eletrónica e associado ao seu passaporte. Não há vinheta nem carimbo. A comparação com o ESTA norte-americano ou a NZeTA neozelandesa induz em erro: esses são autorizações de entrada, o eVisitor é um visto.",
        },
        {
          p: `Portugal faz parte dos ${F.eligibleCountries} países para os quais este visto está previsto. Quem tem um destes passaportes pede o eVisitor e paga por ele ${F.fee}. Os passaportes do Brasil e dos países africanos de língua portuguesa não estão na lista: nesses casos aplica-se o visto de visitante (subclass 600), que é pago.`,
        },
        { h2: "O que é permitido" },
        {
          ul: [
            "Turismo, visitas a familiares e amigos",
            "Atividades de visita de negócios: negociações, feiras, conferências",
            `Estudos ou formação até ${F.studyMonths} meses`,
            "Entradas ilimitadas durante a validade",
          ],
        },
        { h2: "O que não é permitido" },
        {
          ul: [
            "Trabalhar para um empregador australiano",
            "Vender bens ou serviços ao público",
            "Tratamento médico como objetivo da viagem",
            `Estadias superiores a ${F.stayMonths} meses por entrada`,
          ],
        },
        {
          note: "Quem quer trabalhar precisa de outro visto. O eVisitor não pode ser convertido posteriormente para esse fim.",
        },
        { h2: "Condição: estar fora da Austrália" },
        {
          p: "Tem de estar fora da Austrália tanto no momento do pedido como no da concessão. O eVisitor não pode ser pedido nem prorrogado a partir da Austrália.",
        },
      ],
    },
    {
      slug: "evisitor-custo",
      title: "Quanto custa realmente o eVisitor?",
      description:
        "As autoridades não cobram qualquer taxa. Porque é que, ainda assim, aparecem preços em todo o lado e como reconhecer o site oficial.",
      added: "2026-12-19",
      blocks: [
        { h2: "A resposta: nada" },
        {
          p: `O Department of Home Affairs não cobra qualquer taxa pelo eVisitor: ${F.fee}. Também não há taxa de serviço nem custos de processamento. Não precisa de cartão de crédito para fazer o pedido.`,
        },
        { h2: "Então porque aparecem preços em todo o lado?" },
        {
          p: "Quem vê um montante para um eVisitor na internet está a ver os honorários de um intermediário pelo preenchimento do formulário. O visto não é concedido mais depressa nem com mais segurança por isso. Estes sites não são proibidos, mas está a pagar por algo que pode fazer sozinho em poucos minutos.",
        },
        { h2: "Risco de confusão: a ETA é paga" },
        {
          p: `Quem não tem um dos ${F.eligibleCountries} passaportes elegíveis precisa, em vez do eVisitor, da ETA (subclass 601), se o passaporte constar da lista da ETA. Custa ${F.etaFee} e só se pede através de uma app. Os preços que se veem na internet referem-se muitas vezes à ETA, não ao seu visto. Para passaportes que não constam de nenhuma das listas, como o brasileiro, aplica-se o visto de visitante (subclass 600), também pago.`,
        },
        {
          note: "Regra prática: passaporte português → eVisitor → gratuito. Quem indica um preço refere-se a um serviço ou a outro visto.",
        },
        { h2: "Como reconhecer o site oficial" },
        {
          ul: [
            "O endereço termina em immi.homeaffairs.gov.au",
            "Não é pedido qualquer pagamento",
            "Não há publicidade nem tratamento urgente mediante pagamento",
          ],
        },
      ],
    },
    {
      slug: "evisitor-documentos",
      title: "Que documentos são necessários para o pedido?",
      description:
        "Para o eVisitor não precisa de fotografia nem de dados de pagamento. O que é realmente pedido e que respostas originam pedidos de esclarecimento.",
      added: "2026-12-19",
      blocks: [
        { h2: "Sem fotografia, sem dados de pagamento" },
        {
          p: "É a diferença mais visível em relação a outras autorizações de viagem: para o eVisitor não tem de carregar uma fotografia de passaporte nem indicar um cartão de crédito. Ambos são dispensados porque o visto é gratuito e concedido apenas com base nos dados.",
        },
        { h2: "O que deve ter à mão" },
        {
          ul: [
            "Passaporte: número, datas de emissão e de validade, país emissor",
            "Dados pessoais escritos exatamente como no passaporte",
            "Um endereço de e-mail que consiga consultar durante a viagem",
            "Informação sobre o motivo da estadia e o período aproximado da viagem",
          ],
        },
        { h2: "As respostas que complicam" },
        {
          p: "São também feitas perguntas sobre saúde e registo criminal. Quem declara algo, por exemplo antecedentes de tuberculose ou uma condenação, não recebe automaticamente uma recusa, mas as autoridades podem pedir comprovativos. Nesse caso, a análise demora mais do que os habituais minutos.",
        },
        {
          note: "Declarações falsas são um risco maior do que a situação em si. Um antecedente declarado leva com menos frequência a uma recusa do que um antecedente omitido.",
        },
        { h2: "Copiar os nomes com exatidão" },
        {
          p: "Os acentos e os apelidos compostos são a fonte de erros mais comum. Copie a grafia exatamente da zona de leitura ótica do passaporte, onde, por exemplo, CONCEIÇÃO aparece como CONCEICAO. Se o nome não coincidir, o visto pode não ser encontrado no check-in.",
        },
      ],
    },
    {
      slug: "evisitor-prazo-de-decisao",
      title: "Quanto tempo demora a decisão?",
      description:
        "Normalmente minutos, por vezes dias. O que atrasa a análise e porque é que não existe tratamento urgente pago.",
      added: "2026-12-19",
      blocks: [
        { h2: "Em regra, muito rápido" },
        {
          p: `A maioria dos pedidos é verificada automaticamente e decidida em poucos minutos. As autoridades indicam como intervalo típico ${DECISION}. Não é uma garantia, mas um valor de referência.`,
        },
        { h2: "O que prolonga a análise" },
        {
          ul: [
            "Respostas sobre saúde ou registo criminal que desencadeiam uma análise manual",
            "Diferenças entre o pedido e os dados do passaporte",
            "Um passaporte prestes a caducar",
            "Recusas anteriores de vistos australianos",
          ],
        },
        { h2: "Não existe tratamento urgente pago" },
        {
          p: "Nenhum prestador consegue acelerar a concessão. Quem vende tratamento urgente mediante pagamento está a vender algo que as autoridades não oferecem. A ordem de análise não se compra.",
        },
        {
          note: `Mesmo assim, conte com alguma margem: faça o pedido assim que a data da viagem estiver definida, não no dia do voo. O visto é válido ${F.validMonths} meses, por isso um pedido antecipado não lhe custa nada.`,
        },
      ],
    },
    {
      slug: "evisitor-verificar-estado",
      title: "Verificar o estado: o meu visto foi concedido?",
      description:
        "Como verificar o estado do seu eVisitor quando não chega nenhum e-mail, e onde nunca deve introduzir o número do passaporte.",
      added: "2026-12-19",
      blocks: [
        { h2: "A confirmação chega por e-mail" },
        {
          p: "Após a concessão, recebe uma confirmação no endereço indicado. Não há nenhum documento para imprimir, nem é exigido: o visto está associado eletronicamente ao seu passaporte e é consultado automaticamente no check-in.",
        },
        { h2: "Se o e-mail não chegar" },
        {
          ul: [
            "Verifique as pastas de spam e de promoções",
            "Confirme que o endereço indicado no pedido não tinha gralhas",
            "Consulte o estado diretamente através do VEVO (Visa Entitlement Verification Online)",
          ],
        },
        { h2: "O VEVO é a via oficial" },
        {
          p: "O VEVO é o serviço de consulta gratuito das autoridades australianas. Permite ver se existe um visto associado ao seu passaporte e de que tipo. As companhias aéreas também consultam esta base de dados.",
        },
        {
          note: "Introduza o número do passaporte apenas em sites que terminem em homeaffairs.gov.au. Não precisa de terceiros que oferecem uma «verificação de estado» paga.",
        },
      ],
    },
    {
      slug: "evisitor-perguntas-frequentes",
      title: "Perguntas frequentes sobre o eVisitor",
      description:
        "Respostas curtas às perguntas mais feitas antes de uma viagem à Austrália.",
      added: "2026-12-19",
      blocks: [
        { h2: "Como português, preciso mesmo de visto?" },
        {
          p: "Sim. A Austrália não tem entrada sem visto para turistas. Mesmo numa escala em que saia da zona de trânsito precisa de visto. Para passaportes portugueses, o visto previsto é o eVisitor.",
        },
        { h2: "Tenho passaporte brasileiro (ou angolano, moçambicano, cabo-verdiano). Posso pedir o eVisitor?" },
        {
          p: "Não. Estes passaportes não constam da lista do eVisitor nem da lista da ETA. Precisa do visto de visitante (subclass 600), que é pago e se pede no site do Department of Home Affairs. As restantes indicações deste guia sobre o eVisitor gratuito não se aplicam a si.",
        },
        { h2: "Tenho de imprimir o visto?" },
        {
          p: "Não. Está associado eletronicamente ao passaporte. Muitas pessoas levam o e-mail de confirmação mesmo assim; não faz mal, mas não é necessário.",
        },
        { h2: "Tenho um passaporte novo. O visto continua válido?" },
        {
          p: "Sim, desde que associe o novo passaporte. Para isso, atualize os dados do passaporte no ImmiAccount (Update details → Change of passport details). Segundo o Department of Home Affairs, o novo passaporte fica associado ao seu eVisitor em 3 dias úteis. Não é necessário um novo pedido de eVisitor. Apenas os titulares de uma ETA (subclass 601) têm de fazer um novo pedido com o novo passaporte.",
        },
        { h2: "Tenho duas nacionalidades. Que passaporte conta?" },
        {
          p: "O passaporte com que entra no país. Peça o visto para esse passaporte e viaje com ele. Com dupla nacionalidade portuguesa e brasileira, use o passaporte português: só com ele tem acesso ao eVisitor.",
        },
        { h2: "Posso prorrogar no local?" },
        {
          p: `Não. O eVisitor não pode ser prorrogado nem pedido de novo dentro da Austrália. Quem quiser ficar mais de ${F.stayMonths} meses precisa de outro visto e deve tratar disso a tempo.`,
        },
        { h2: "O seguro de viagem é obrigatório?" },
        {
          p: "Não para o visto. A Austrália não exige comprovativo. Como os cuidados de saúde para visitantes são caros, o seguro é, ainda assim, fortemente recomendado.",
        },
      ],
    },
    {
      slug: "sobre-este-site",
      title: "Sobre este site e o seu responsável",
      description:
        "Informação sobre o responsável por este guia independente sobre o visto australiano eVisitor, bem como sobre conteúdos e responsabilidade.",
      added: "2026-12-19",
      blocks: [
        { h2: "Quem gere este site" },
        {
          p: "Este site é um guia editorial independente sobre o visto australiano eVisitor (subclass 651). Não é gerido por nenhuma entidade pública e não tem qualquer ligação ao Governo australiano nem ao Department of Home Affairs.",
        },
        {
          p: "Responsável: MediaX Co., Ltd. (Japão). Para contactos, escreva para webmaster@mediax.biz.",
        },
        { h2: "O que não fazemos" },
        {
          ul: [
            "Não apresentamos pedidos de visto nem recebemos pedidos.",
            "Não cobramos nada pela informação deste site.",
            "Não prestamos aconselhamento jurídico nem em matéria de imigração.",
          ],
        },
        { h2: "Conteúdo e atualidade" },
        {
          p: "Toda a informação se baseia nas publicações do Department of Home Affairs à data de verificação indicada. As regras de imigração mudam; prevalece sempre o site oficial. Se encontrar um erro, escreva-nos e corrigimo-lo.",
        },
        {
          note: "Antes de tomar decisões sobre a sua viagem, confirme sempre a informação em immi.homeaffairs.gov.au.",
        },
      ],
    },
    {
      slug: "privacidade",
      title: "Política de privacidade",
      description:
        "Que dados este site recolhe, porque os recolhe e que direitos tem ao abrigo do RGPD.",
      added: "2026-12-19",
      blocks: [
        { h2: "Em resumo" },
        {
          p: "Este site é uma página informativa estática. Não pedimos registo, não vendemos produtos e não recolhemos dados de passaporte. Os dados pessoais são tratados apenas na medida tecnicamente necessária ao funcionamento do site.",
        },
        { h2: "Registos do servidor" },
        {
          p: "O site é servido através do Cloudflare Pages. Em cada acesso, o fornecedor trata dados tecnicamente necessários, como endereço IP, data e hora, endereço consultado e informação sobre o navegador e o sistema operativo. Estes dados servem para garantir o funcionamento seguro e prevenir ataques.",
        },
        { h2: "Cookies e análise" },
        {
          p: "Não utilizamos cookies publicitários nem scripts de rastreio de terceiros. Se no futuro for acrescentada uma medição de audiências, isso será indicado nesta página antes de entrar em funcionamento.",
        },
        { h2: "Ligações externas" },
        {
          p: "Remetemos para os sites oficiais das autoridades australianas. Os responsáveis por esses sites respondem pelo respetivo conteúdo, e aplicam-se as suas próprias políticas de privacidade.",
        },
        { h2: "Os seus direitos" },
        {
          ul: [
            "Acesso aos dados tratados a seu respeito",
            "Retificação de dados incorretos",
            "Apagamento, desde que não exista obrigação de conservação",
            "Limitação do tratamento e oposição",
            "Reclamação junto de uma autoridade de controlo de proteção de dados",
          ],
        },
        {
          p: "Para questões de privacidade, contacte-nos através de webmaster@mediax.biz.",
        },
      ],
    },
    {
      slug: "termos-de-utilizacao",
      title: "Termos de utilização",
      description:
        "Condições de utilização deste guia independente sobre o visto australiano eVisitor.",
      added: "2026-12-19",
      blocks: [
        { h2: "Finalidade deste site" },
        {
          p: "Os conteúdos deste site destinam-se a informação geral sobre o visto australiano eVisitor. Não constituem aconselhamento jurídico nem em matéria de imigração e não criam qualquer relação de mandato.",
        },
        { h2: "Não tratamos pedidos" },
        {
          p: "Não somos intermediários nem uma entidade pública. Os pedidos são apresentados exclusivamente no site oficial do Department of Home Affairs. Não recebemos pedidos, pagamentos nem dados de passaporte.",
        },
        { h2: "Responsabilidade" },
        {
          p: "Procuramos manter a informação cuidadosamente verificada e atualizada, mas não podemos garantir que esteja completa e correta. Só respondemos por danos resultantes da utilização desta informação em caso de dolo ou negligência grave.",
        },
        { h2: "Direitos de autor" },
        {
          p: "Os textos e o design deste site estão protegidos por direitos de autor. Não é permitida a reprodução de páginas inteiras sem autorização; citações curtas com indicação da fonte e ligação são bem-vindas.",
        },
        { h2: "Alterações" },
        {
          p: "Podemos alterar estes termos se o site ou os requisitos legais mudarem. Aplica-se a versão publicada nesta página em cada momento.",
        },
      ],
    },
  ],
  articles: [
    {
      slug: "evisitor-pedido-passo-a-passo",
      title: "Pedir o eVisitor: passo a passo pelo formulário oficial",
      description:
        "Do ImmiAccount ao e-mail de confirmação: que dados o formulário oficial do eVisitor pede e onde os pedidos costumam ficar parados.",
      added: "2026-12-19",
      blocks: [
        {
          p: `O pedido de eVisitor (subclass 651) é feito inteiramente online, no site do Department of Home Affairs. Custa ${F.fee}. Precisa de um passaporte válido, de um endereço de e-mail e de cerca de quinze minutos. Este passo a passo aplica-se a passaportes portugueses e de outros países elegíveis; com passaporte brasileiro ou de um país africano de língua portuguesa, o formulário correto é o do visto de visitante (subclass 600).`,
        },
        { h2: "1. Criar um ImmiAccount" },
        {
          p: "Todos os pedidos passam por uma conta de utilizador chamada ImmiAccount. Crie-a com um endereço de e-mail que use de forma permanente: a decisão é enviada exatamente para esse endereço.",
        },
        { h2: "2. Dados pessoais e do passaporte" },
        {
          p: "Copie o nome, o número do passaporte e as datas de emissão e de validade exatamente como constam do passaporte, incluindo apelidos compostos e hífenes. As diferenças são o motivo mais frequente de pedidos de esclarecimento.",
        },
        {
          ul: [
            "O passaporte tem de estar válido no momento do pedido.",
            "O visto fica associado a esse passaporte.",
            "Se tiver um passaporte novo, atualize os dados do passaporte no ImmiAccount; não é necessário um novo pedido.",
          ],
        },
        { h2: "3. Saúde e registo criminal" },
        {
          p: "Vai responder a perguntas sobre tuberculose, tratamentos previstos na Austrália e condenações. Responda com verdade: declarações falsas levam à recusa e podem prejudicar pedidos futuros.",
        },
        {
          note: "Os pedidos simples são muitas vezes decididos automaticamente. Assim que uma resposta tem de ser analisada, pode demorar bastante mais; por isso, não deixe o pedido para pouco antes do voo.",
        },
        { h2: "4. Submeter e aguardar a decisão" },
        {
          p: `Depois de submeter, recebe uma confirmação no ImmiAccount. Muitas decisões chegam ${DECISION}. Guarde a notificação de concessão, mesmo que não lha peçam no check-in: é a prova mais simples se surgirem dúvidas.`,
        },
        { h2: "Onde os pedidos ficam parados" },
        {
          ul: [
            "Pedido feito a partir da Austrália, o que não é possível.",
            "Gralhas no número do passaporte.",
            "Endereço de e-mail com gralhas, de modo que a decisão nunca chega.",
            "Serviços pagos de preenchimento que cobram uma taxa, embora o visto seja gratuito.",
          ],
        },
      ],
    },
    {
      slug: "evisitor-ou-eta",
      title: "eVisitor ou ETA? Que visto corresponde a cada passaporte",
      description: `A Austrália tem dois vistos eletrónicos de visitante. O eVisitor é gratuito e destina-se a passaportes europeus; a ETA custa ${F.etaFee} e só se pede através de uma app.`,
      added: "2026-12-19",
      blocks: [
        {
          p: "A Austrália atribui dois vistos eletrónicos para estadias curtas que são facilmente confundidos. A diferença não está no motivo da viagem, mas na nacionalidade.",
        },
        { h2: "eVisitor (subclass 651)" },
        {
          ul: [
            `Para passaportes de ${F.eligibleCountries} países europeus, incluindo Portugal`,
            `Custo: ${F.fee}`,
            `Válido ${F.validMonths} meses, estadia até ${F.stayMonths} meses por entrada`,
            "Pedido no site (ImmiAccount); não existe app para este visto",
          ],
        },
        { h2: "ETA (subclass 601)" },
        {
          ul: [
            "Para passaportes de países como Japão, EUA, Canadá, Singapura, Malásia, Coreia do Sul",
            `Custo: ${F.etaFee}`,
            "Pedido exclusivamente através da app oficial, que lê o chip do passaporte",
            "Validade e duração da estadia correspondem, no essencial, às do eVisitor",
          ],
        },
        { h2: "O que isto significa na prática" },
        {
          p: "Com passaporte português, pede o eVisitor e não paga nada. Se viajar com alguém que tenha passaporte não europeu, essa pessoa precisa, consoante o país, da ETA (e, portanto, de um smartphone com NFC) ou do visto de visitante (subclass 600). Os passaportes do Brasil, de Angola, de Moçambique, de Cabo Verde e dos restantes países lusófonos fora da Europa não constam de nenhuma das duas listas: precisam do visto de visitante (subclass 600). Tenha isto em conta se reservarem em conjunto.",
        },
        {
          note: `Quem não é elegível para nenhum dos dois precisa do visto de visitante (subclass 600), que é pago. Atualizado a 17 de agosto de 2026.`,
        },
      ],
    },
    {
      slug: "evisitor-validade-e-estadia",
      title: "Validade, duração da estadia e entradas múltiplas",
      description: `Como se relacionam os ${F.validMonths} meses de validade e os ${F.stayMonths} meses de estadia por entrada, com exemplos para viagens mais longas.`,
      added: "2026-12-19",
      blocks: [
        {
          p: `No eVisitor confundem-se muitas vezes dois períodos: a validade do visto (${F.validMonths} meses) e a duração permitida de cada estadia (${F.stayMonths} meses).`,
        },
        { h2: "A validade" },
        {
          p: `O visto é válido ${F.validMonths} meses a contar do dia da concessão, não da entrada. Se o seu passaporte caducar antes, o visto deixa de poder ser usado com ele.`,
        },
        { h2: "A estadia" },
        {
          p: `Cada entrada pode durar até ${F.stayMonths} meses. Durante a validade pode entrar as vezes que quiser, desde que cada estadia respeite esse limite.`,
        },
        { h2: "Exemplo de uma viagem mais longa" },
        {
          ul: [
            "Concessão em março: o visto é válido até março do ano seguinte.",
            `Entrada em abril, estadia até julho: são ${F.stayMonths} meses, ou seja, o limite máximo.`,
            "Saída para a Nova Zelândia e nova entrada na Austrália: começa uma nova contagem.",
          ],
        },
        {
          note: "Saídas e reentradas curtas apenas para reiniciar o prazo chamam a atenção no controlo fronteiriço. A entrada e a duração permitida são decididas caso a caso pela Australian Border Force.",
        },
        { h2: "Se quiser ficar mais tempo" },
        {
          p: "Não está prevista a prorrogação do eVisitor no país. Quem quiser ficar mais tempo tem de pedir outro visto e, em regra, a partir de fora da Austrália.",
        },
      ],
    },
  ],
};
