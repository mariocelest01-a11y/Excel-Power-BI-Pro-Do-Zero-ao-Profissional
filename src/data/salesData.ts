export interface ValueStackItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlight?: boolean;
  valueTag: string;
}

export interface BonusItem {
  id: string;
  title: string;
  retailValue: string;
  description: string;
  outcome: string;
}

export interface BenefitItem {
  id: string;
  metric: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  city: string;
  avatar?: string;
  initials: string;
  before: string;
  outcome: string;
}

export interface TemplatePreview {
  id: string;
  category: 'Financeiro' | 'Vendas & CRM' | 'Recursos Humanos' | 'Logística' | 'Marketing';
  title: string;
  format: string;
  kpis: string[];
  setupTime: string;
}

export interface ModuleItem {
  index: string;
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CHECKOUT_URL = 'https://checkout.escalepay.com/9409365';

export const COURSE_IMAGES = {
  heroDashboard: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_01.47.50_8b538b42.jpeg',
  templatesGrid: '/src/assets/images/templates_grid_showcase_1797289866192.jpg',
  manualFrustration: '/src/assets/images/manual_excel_frustration_1797289866250.jpg',
  certificate: '/src/assets/images/certificate_pro_showcase_1797289866018.jpg',
  excelPreview: '/src/assets/images/excel_dashboard_preview_1797291233603.jpg',
  powerbiPreview: '/src/assets/images/powerbi_dashboard_preview_1797291232879.jpg',
  coursePlatform: '/src/assets/images/course_platform_mockup_1797291233402.jpg',
  bonusBundle: '/src/assets/images/bonus_pack_bundle_1797291233522.jpg',
  portraitPorto: '/src/assets/images/student_portrait_porto_1797291233665.jpg',
  portraitLisboa: '/src/assets/images/student_portrait_lisboa_1797291235210.jpg',
} as const;

export const HERO_COPY = {
  kicker: 'Oferta Especial · Acesso Imediato · +100 Templates Incluídos',
  headline:
    'Se ainda estás a perder horas a fazer relatórios manuais no Excel… está na hora de parares de desperdiçar o teu tempo.',
  subheadline:
    'Do zero ao profissional em Excel e Power BI + mais de 100 templates de dashboards prontos. Tudo por apenas 9,90€.',
  ctaLabel: 'QUERO O CURSO + 100 TEMPLATES POR 9,90€',
  urgencyText: 'Acesso imediato · Garantia de 30 dias',
};

export const PROBLEM_POINTS = [
  {
    index: '01',
    title: 'Horas perdidas a copiar e colar células à mão',
    text: 'Enquanto outros fecham o portátil a horas, tu continuas preso a folhas desorganizadas, a corrigir fórmulas quebradas e a rezar para que o PROCV não dê erro antes da reunião.',
  },
  {
    index: '02',
    title: 'Trabalhas o dobro e ficas invisível nas promoções',
    text: 'As direções não premiam quem passa a noite a montar tabelas manuais. Premiam quem abre um dashboard limpo, clica num filtro e responde com números exatos em 3 segundos.',
  },
  {
    index: '03',
    title: 'Quem fica preso ao método manual está a ser ultrapassado',
    text: 'Saber apenas o básico de Excel já não chega em Portugal. Quem domina automatização e Power BI ganha melhor, trabalha menos horas e passa à frente de toda a concorrência.',
  },
];

export const EXCEL_FLOW = ['Organizar', 'Calcular', 'Automatizar'];
export const POWERBI_FLOW = ['Transformar', 'Modelar', 'Dashboards'];

export const EXCEL_MODULES: ModuleItem[] = [
  {
    index: '01',
    title: 'Fundamentos & Estrutura Limpa',
    text: 'Organiza bases de dados de forma profissional para nunca mais teres folhas lentas nem confusas.',
  },
  {
    index: '02',
    title: 'Fórmulas que Resolvem Problemas Reais',
    text: 'Domina PROCX, PROCV, SOMASES, SE composto e funções de texto/data sem decorar nada.',
  },
  {
    index: '03',
    title: 'Tabelas Dinâmicas & Power Query',
    text: 'Limpa, junta e atualiza milhares de linhas automaticamente com um único clique.',
  },
];

export const POWERBI_MODULES: ModuleItem[] = [
  {
    index: '01',
    title: 'ETL & Modelação Relacional',
    text: 'Importa dados de Excel, ERP ou CSV e liga tabelas de vendas, metas e clientes sem fórmulas pesadas.',
  },
  {
    index: '02',
    title: 'Medidas DAX Essenciais',
    text: 'Cria cálculos de faturação acumulada, margens, rankings e comparativos anuais em minutos.',
  },
  {
    index: '03',
    title: 'Dashboards Executivos Interativos',
    text: 'Constrói relatórios visuais que impressionam chefias e respondem a qualquer pergunta ao vivo.',
  },
];

export const VALUE_STACK: ValueStackItem[] = [
  {
    id: 'templates',
    index: '01',
    title: '+100 Templates de Dashboards Prontos a Usar',
    subtitle: 'O Grande Diferencial · Ficheiros .PBIX e .XLSX Editáveis',
    description:
      'Biblioteca completa com mais de 100 painéis profissionais para Finanças, Vendas, RH, Logística, Stock e Marketing. Troca os dados pelos teus e apresenta relatórios executivos em minutos.',
    highlight: true,
    valueTag: 'Valor real: 149€',
  },
  {
    id: 'curso',
    index: '02',
    title: 'Curso Completo Excel + Power BI (Do Zero ao Profissional)',
    subtitle: 'Aulas Práticas Passo a Passo',
    description:
      'Sem teoria académica aborrecida. Aprendes exatamente o que as empresas em Portugal pedem no dia a dia: desde fórmulas essenciais e Power Query até modelação e DAX avançado.',
    valueTag: 'Valor real: 97€',
  },
  {
    id: 'certificado',
    index: '03',
    title: 'Certificado Profissional de Conclusão',
    subtitle: 'Pronto para o LinkedIn e Currículo',
    description:
      'Comprova formalmente as tuas competências em análise de dados, Excel avançado e Power BI perante recrutadores e chefias.',
    valueTag: 'Incluído',
  },
  {
    id: 'vitalicio',
    index: '04',
    title: 'Acesso Vitalício + Atualizações Futuras',
    subtitle: 'Sem Mensalidades · Pagamento Único',
    description:
      'Pagas 9,90€ uma única vez e ficas com acesso permanente às aulas, ficheiros de exercícios e novos templates adicionados à plataforma.',
    valueTag: 'Sem subscrições',
  },
  {
    id: 'bonus',
    index: '05',
    title: '4 Bónus Exclusivos de Aceleração Profissional',
    subtitle: 'Ferramentas Práticas de Produtividade Imediata',
    description:
      'Guias rápidos de fórmulas DAX, pacote de ícones corporativos, preparação para testes técnicos de recrutamento e protocolo de automatização semanal.',
    valueTag: 'Valor real: 112€',
  },
];

export const TEMPLATE_PREVIEWS: TemplatePreview[] = [
  {
    id: 'tpl-fin-1',
    category: 'Financeiro',
    title: 'Controlo de Tesouraria & Fluxo de Caixa 360°',
    format: 'Power BI (.pbix) + Excel (.xlsx)',
    kpis: ['Liquidez Corrente', 'Cash Burn Mensal', 'Orçado vs Real'],
    setupTime: '4 min',
  },
  {
    id: 'tpl-fin-2',
    category: 'Financeiro',
    title: 'Demonstração de Resultados (DR) & Margem EBITDA',
    format: 'Power BI (.pbix)',
    kpis: ['EBITDA %', 'Custos Fixos', 'Variação Homóloga'],
    setupTime: '5 min',
  },
  {
    id: 'tpl-ven-1',
    category: 'Vendas & CRM',
    title: 'Funil Comercial & Performance de Vendedores',
    format: 'Power BI (.pbix) + Excel (.xlsx)',
    kpis: ['Taxa de Conversão', 'Ticket Médio', 'Meta Mensal %'],
    setupTime: '3 min',
  },
  {
    id: 'tpl-ven-2',
    category: 'Vendas & CRM',
    title: 'Análise de Faturação por Região & Canal',
    format: 'Power BI (.pbix)',
    kpis: ['Receita Líquida', 'Recorrência', 'Top 10 Clientes'],
    setupTime: '4 min',
  },
  {
    id: 'tpl-rh-1',
    category: 'Recursos Humanos',
    title: 'Painel de Turnover, Absentismo & Massa Salarial',
    format: 'Power BI (.pbix) + Excel (.xlsx)',
    kpis: ['Taxa de Rotatividade', 'Custo por Colaborador', 'Horas Extra'],
    setupTime: '5 min',
  },
  {
    id: 'tpl-log-1',
    category: 'Logística',
    title: 'Gestão de Stock, Rutura & Entregas OTIF',
    format: 'Excel (.xlsx) + Power BI (.pbix)',
    kpis: ['OTIF 94,6%', 'Rotação de Inventário', 'Lead Time Médio'],
    setupTime: '4 min',
  },
  {
    id: 'tpl-mkt-1',
    category: 'Marketing',
    title: 'ROI de Campanhas, CAC & Custo por Lead',
    format: 'Power BI (.pbix)',
    kpis: ['ROAS', 'CAC', 'Pipeline Gerado'],
    setupTime: '3 min',
  },
  {
    id: 'tpl-rh-2',
    category: 'Recursos Humanos',
    title: 'Recrutamento & Tempo Médio de Contratação',
    format: 'Excel (.xlsx)',
    kpis: ['Time-to-Hire', 'Candidatos por Vaga', 'Aprovação'],
    setupTime: '4 min',
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    title: 'Cofre de Fórmulas & Medidas DAX Prontas a Copiar',
    retailValue: '37€',
    description:
      'Mais de 60 fórmulas de Excel e medidas DAX testadas em ambiente empresarial. Copia, cola e calcula acumulados, YoY, margens e rankings sem perder tempo.',
    outcome: 'Elimina erros de sintaxe e acelera relatórios em 5x.',
  },
  {
    id: 'bonus-2',
    title: 'Kit Visual Executivo: Paletas, Temas JSON & Ícones Corporativos',
    retailValue: '29€',
    description:
      'Os mesmos layouts limpos usados por consultoras em Lisboa e no Porto. Importa o tema com um clique e dá aspeto sénior a qualquer painel.',
    outcome: 'Dashboards com visual profissional sem perder horas em design.',
  },
  {
    id: 'bonus-3',
    title: 'Guia de Testes Técnicos: Como Passar Entrevistas de Excel e BI',
    retailValue: '27€',
    description:
      'Exercícios reais de processos de seleção em Portugal resolvidos passo a passo para não congelares quando o recrutador pedir um teste prático.',
    outcome: 'Confiança total em entrevistas para cargos melhor pagos.',
  },
  {
    id: 'bonus-4',
    title: 'Protocolo Semanal de Automatização em 15 Minutos',
    retailValue: '19€',
    description:
      'Fluxo direto para ligar o teu ERP ou ficheiros CSV ao Power Query e atualizar o relatório da semana inteira carregando apenas em "Atualizar Tudo".',
    outcome: 'Recupera até 8 horas produtivas todas as semanas.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'ben-1',
    metric: '-8h / semana',
    title: 'Poupa Horas Reais Todos os Meses',
    description:
      'Substitui cópias manuais e folhas lentas por fluxos automáticos que se atualizam em segundos.',
  },
  {
    id: 'ben-2',
    metric: '100+ Modelos',
    title: 'Impressiona Chefias e Clientes no Primeiro Dia',
    description:
      'Chega às reuniões com painéis interativos onde qualquer decisão se vê num segundo.',
  },
  {
    id: 'ben-3',
    metric: 'Top 5%',
    title: 'Destaca-te Imediatamente na Tua Equipa',
    description:
      'Passas de quem preenche tabelas para a pessoa estratégica a quem todos recorrem.',
  },
  {
    id: 'ben-4',
    metric: '+ Valorização',
    title: 'Aumenta o Teu Valor de Mercado',
    description:
      'Excel avançado + Power BI abre portas a aumentos salariais, promoções e trabalho remoto.',
  },
];

export const MARKET_STATS = [
  {
    value: '+2.400',
    label: 'Vagas ativas em Portugal exigem Excel Avançado e Power BI (LinkedIn & Net-Empregos)',
  },
  {
    value: '83%',
    label: 'Das PMEs e grandes empresas em Lisboa, Porto e Braga migram relatórios manuais para BI',
  },
  {
    value: '15 min',
    label: 'Tempo médio para adaptar um dos +100 templates incluídos aos dados da tua empresa',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Diogo Ferreira',
    role: 'Controller Financeiro',
    company: 'Grupo Logístico do Norte',
    city: 'Porto',
    avatar: '/src/assets/images/student_portrait_porto_1797291233665.jpg',
    initials: 'DF',
    before: 'Antes demorava duas tardes inteiras a fechar o mapa mensal de custos em Excel.',
    outcome:
      'Adaptei dois templates do pack na primeira semana e agora fecho o reporte em 20 minutos. O diretor financeiro pediu-me para padronizar os dashboards de toda a equipa.',
  },
  {
    id: 'test-2',
    name: 'Mariana Albuquerque',
    role: 'Analista Comercial',
    company: 'TechRetail PT',
    city: 'Lisboa',
    avatar: '/src/assets/images/student_portrait_lisboa_1797291235210.jpg',
    initials: 'MA',
    before: 'Fui chamada para uma entrevista que exigia Power BI e só conhecia o básico do Excel.',
    outcome:
      'Maratonei as aulas num fim de semana, levei um portefólio montado com os templates e garanti a vaga com um salto de 320€ líquidos no salário base.',
  },
  {
    id: 'test-3',
    name: 'Tiago Azevedo',
    role: 'Responsável de Operações',
    company: 'Indústria Metalomecânica',
    city: 'Braga',
    initials: 'TA',
    before: 'Tinha medo de mexer em DAX e achava que Power BI era coisa só para programadores.',
    outcome:
      'A didática direta sem rodeios destravou tudo. Hoje controlo ruturas de stock e prazos de entrega em tempo real no ecrã da fábrica. Por 9,90€ é imbatível.',
  },
];

export const MARKET_COMPARISON = [
  {
    id: 'tradicional',
    title: 'Formações Tradicionais',
    price: '350€ – 650€',
    items: ['Meses de aulas teóricas', 'Sem dashboards prontos', 'Horários rígidos'],
    highlighted: false,
  },
  {
    id: 'combo',
    title: 'Excel + Power BI Pro + 100 Templates',
    price: '9,90€',
    items: [
      'Curso completo de Excel',
      'Curso completo de Power BI',
      '+100 Templates prontos',
      '4 Bónus exclusivos',
      'Certificado de conclusão',
      'Acesso vitalício e imediato',
    ],
    highlighted: true,
  },
  {
    id: 'avulso',
    title: 'Templates Avulsos',
    price: '120€ – 240€',
    items: ['Apenas ficheiros soltos', 'Sem explicação prática', 'Sem garantia nem bónus'],
    highlighted: false,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Nunca trabalhei com Power BI e sei pouco de Excel. Vou conseguir acompanhar?',
    answer:
      'Sim. O curso começa literalmente do zero — desde abrir o programa e organizar dados corretamente até criares dashboards profissionais em Power BI. Não precisas de saber programar nem de bases prévias.',
  },
  {
    id: 'faq-2',
    question: 'Como e quando recebo o curso e os +100 templates?',
    answer:
      'O acesso é imediato após a confirmação do pagamento. Recebes no teu e-mail o link direto para a área de alunos com todas as aulas, o certificado e o download completo dos +100 templates e bónus.',
  },
  {
    id: 'faq-3',
    question: 'Os templates funcionam mesmo no meu computador? Preciso de pagar licenças caras?',
    answer:
      'O Power BI Desktop é 100% gratuito para descarregar da Microsoft. Todos os templates em Excel (.xlsx) e Power BI (.pbix) são editáveis, desbloqueados e prontos para colocares os teus próprios números.',
  },
  {
    id: 'faq-4',
    question: '9,90€ é mensalidade ou pagamento único?',
    answer:
      'Pagamento único de 9,90€ com IVA incluído. Não existem cobranças escondidas, renovações automáticas nem mensalidades. Pagas uma vez e o acesso é vitalício.',
  },
  {
    id: 'faq-5',
    question: 'Posso pagar por MB Way, Multibanco ou Cartão?',
    answer:
      'Sim. Tens disponíveis os métodos mais usados em Portugal: MB Way (aprovação instantânea no telemóvel), Cartão de Crédito/Débito e Referência Multibanco.',
  },
  {
    id: 'faq-6',
    question: 'E se eu comprar e achar que não é para mim?',
    answer:
      'Tens 30 dias de garantia incondicional. Se não ficares satisfeito com as aulas ou com os mais de 100 templates, envias um e-mail e devolvemos 100% dos teus 9,90€ sem burocracias.',
  },
];
