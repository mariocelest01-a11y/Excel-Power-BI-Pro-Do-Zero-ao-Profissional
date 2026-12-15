import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Gift,
  GraduationCap,
  Infinity as InfinityIcon,
  LayoutDashboard,
  Zap,
} from 'lucide-react';
import { ResilientImage } from './components/ResilientImage';
import { TemplateShowcase } from './components/TemplateShowcase';
import {
  BONUSES,
  CHECKOUT_URL,
  COURSE_IMAGES,
  FAQS,
  HERO_COPY,
  MARKET_COMPARISON,
  MARKET_STATS,
  TESTIMONIALS,
  VALUE_STACK,
} from './data/salesData';

export default function App() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const renderValueIcon = (id: string) => {
    switch (id) {
      case 'templates':
        return <LayoutDashboard className="w-6 h-6 text-[#0B1221]" aria-hidden="true" />;
      case 'curso':
        return <GraduationCap className="w-6 h-6 text-[#22C55E]" aria-hidden="true" />;
      case 'certificado':
        return <Award className="w-6 h-6 text-[#F5C518]" aria-hidden="true" />;
      case 'vitalicio':
        return <InfinityIcon className="w-6 h-6 text-[#22C55E]" aria-hidden="true" />;
      default:
        return <Gift className="w-6 h-6 text-[#F5C518]" aria-hidden="true" />;
    }
  };

  return (
    <div id="topo" className="min-h-screen flex flex-col bg-[#0B1221] text-slate-100 pb-16 sm:pb-0">
      <main className="flex-1">
        {/* 1. HEADLINE + 2. SUBHEADLINE + 3. MOCKUP DO PRODUTO */}
        <section
          style={{ backgroundImage: 'var(--gradient-hero)' }}
          className="px-4 sm:px-6 pt-10 pb-16 sm:pt-16 sm:pb-20 border-b border-[#263659]/70"
        >
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-[#F5C518]">
              {HERO_COPY.kicker}
            </p>

            {/* Headline */}
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] mx-auto max-w-4xl">
              {HERO_COPY.headline}
            </h1>

            {/* Subheadline */}
            <p className="mt-5 text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              {HERO_COPY.subheadline}
            </p>

            {/* Mockup do Produto */}
            <div className="mt-8 mx-auto max-w-4xl rounded-2xl overflow-hidden border border-[#263659] bg-[#16223C] shadow-[var(--shadow-card)]">
              <div className="w-full overflow-hidden">
                <ResilientImage
                  src={COURSE_IMAGES.heroDashboard}
                  alt="Mockup do curso Excel + Power BI Pro e biblioteca com mais de 100 dashboards prontos"
                  fallbackTitle="Excel + Power BI Pro + 100 Templates"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Dual Tool Identifier */}
            <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 max-w-xl mx-auto">
              <div className="rounded-2xl border border-[#22C55E]/45 bg-[#16223C]/80 px-4 py-3.5 text-sm sm:text-lg font-extrabold tracking-wide text-[#22C55E]">
                EXCEL
              </div>
              <span className="text-2xl sm:text-3xl font-black text-[#F5C518]">+</span>
              <div className="rounded-2xl border border-[#F5C518]/45 bg-[#16223C]/80 px-4 py-3.5 text-sm sm:text-lg font-extrabold tracking-wide text-[#F5C518]">
                POWER BI
              </div>
            </div>

            {/* Product Mockup Previews Strip */}
            <div className="mt-5 mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="rounded-xl overflow-hidden border border-[#263659] bg-[#16223C]">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={COURSE_IMAGES.coursePlatform}
                    alt="Plataforma online de aulas em vídeo de Excel e Power BI"
                    fallbackTitle="Área de Alunos"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-3.5 py-2.5 text-xs font-bold text-white">
                  01. Plataforma de Aulas Práticas
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#22C55E]/35 bg-[#16223C]">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={COURSE_IMAGES.excelPreview}
                    alt="Dashboard profissional de vendas e finanças criado em Microsoft Excel"
                    fallbackTitle="Dashboards em Excel"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-3.5 py-2.5 text-xs font-bold text-[#22C55E]">
                  02. Modelos & Fórmulas Excel
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#F5C518]/35 bg-[#16223C]">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={COURSE_IMAGES.powerbiPreview}
                    alt="Painel executivo interativo em Microsoft Power BI"
                    fallbackTitle="Dashboards em Power BI"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-3.5 py-2.5 text-xs font-bold text-[#F5C518]">
                  03. Painéis Executivos Power BI
                </p>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="mt-8 max-w-xl mx-auto space-y-3">
              <a
                href="#oferta"
                style={{ backgroundImage: 'var(--gradient-gold)' }}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl px-6 py-4 sm:py-5 text-sm sm:text-lg font-extrabold tracking-tight text-[#0B1221] shadow-[var(--shadow-gold)] hover:brightness-105 active:scale-[0.98] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C518]"
              >
                <span>QUERO O CURSO + 100 TEMPLATES</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                {HERO_COPY.urgencyText}
              </p>
            </div>
          </div>
        </section>

        {/* 4. O QUE VAIS RECEBER (MOSTRAR O PRODUTO) */}
        <section id="conteudo" className="bg-[#101A2E] px-4 sm:px-6 py-16 sm:py-20 border-b border-[#263659]/70">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5C518]">
                Por Dentro do Produto · Acesso Imediato
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                O que vais receber:
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Vê exatamente o que desbloqueias hoje por 9,90€ — das aulas em vídeo aos ficheiros editáveis em Excel e Power BI prontos a apresentar.
              </p>
            </div>

            {/* Visual Showcase: Por dentro do Excel + Power BI */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border border-[#22C55E]/40 bg-[#16223C] shadow-[var(--shadow-card)]">
                <div className="px-5 py-4 bg-[#0B1221] border-b border-[#263659]">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#22C55E]">
                    EXCEL DO ZERO AO AVANÇADO
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    Relatórios automatizados com Power Query, PROCX e tabelas dinâmicas.
                  </p>
                </div>
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={COURSE_IMAGES.excelPreview}
                    alt="Exemplo visual de dashboard corporativo construído no curso de Excel"
                    fallbackTitle="Dashboard Corporativo em Excel"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#F5C518]/40 bg-[#16223C] shadow-[var(--shadow-card)]">
                <div className="px-5 py-4 bg-[#0B1221] border-b border-[#263659]">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5C518]">
                    POWER BI PROFISSIONAL
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    Dashboards interativos com DAX, segmentações de dados e métricas de gestão.
                  </p>
                </div>
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={COURSE_IMAGES.powerbiPreview}
                    alt="Exemplo visual de painel executivo construído no curso de Power BI"
                    fallbackTitle="Dashboard Executivo em Power BI"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-4">
                {VALUE_STACK.map((item) => (
                  <div
                    key={item.id}
                    className={`p-5 sm:p-6 rounded-2xl border shadow-[var(--shadow-card)] ${
                      item.highlight
                        ? 'bg-[#0B1221] border-[#F5C518] ring-1 ring-[#F5C518]/30'
                        : 'bg-[#16223C] border-[#263659]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          item.highlight
                            ? 'bg-[#F5C518]'
                            : 'bg-[#0B1221] border border-[#263659]'
                        }`}
                      >
                        {renderValueIcon(item.id)}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-xs font-mono font-bold uppercase tracking-wider ${
                              item.highlight ? 'text-[#F5C518]' : 'text-[#22C55E]'
                            }`}
                          >
                            {item.index}. {item.subtitle}
                          </span>
                          <span className="text-xs font-mono font-semibold text-slate-300 tabular-nums">
                            {item.valueTag}
                          </span>
                        </div>

                        <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-[#263659] bg-[#16223C] shadow-[var(--shadow-card)]">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={COURSE_IMAGES.certificate}
                      alt="Certificado de conclusão do curso Excel + Power BI Pro"
                      fallbackTitle="Certificado Profissional Incluído"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5C518]">
                      Certificação Incluída
                    </p>
                    <h3 className="mt-1.5 text-lg font-extrabold text-white">
                      Certificado de Conclusão
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Inclui certificado validado para valorizares o teu LinkedIn e currículo imediatamente.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#263659] bg-[#16223C] shadow-[var(--shadow-card)]">
                  <div className="aspect-[16/9] overflow-hidden">
                    <ResilientImage
                      src={COURSE_IMAGES.coursePlatform}
                      alt="Plataforma online de estudos com acesso vitalício"
                      fallbackTitle="Plataforma de Aulas Online"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <h4 className="text-base font-extrabold text-white">
                      Dentro da Plataforma:
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Curso Excel + Power BI (0 ao Pro)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#F5C518] shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="font-bold text-white">+100 Templates prontos editáveis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Certificado + Acesso Vitalício</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>4 Bónus exclusivos incluídos</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Product Showcase: +100 Templates */}
            <TemplateShowcase />
          </div>
        </section>

        {/* 5. BÓNUS EXCLUSIVOS */}
        <section id="bonus" className="bg-[#0B1221] px-4 sm:px-6 py-16 sm:py-20 border-b border-[#263659]/70">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#F5C518]/35 bg-[#16223C] shadow-[var(--shadow-card)] min-h-[240px]">
                <ResilientImage
                  src={COURSE_IMAGES.bonusBundle}
                  alt="Pacote visual dos bónus exclusivos: folha de fórmulas DAX, temas corporativos e pack de ícones"
                  fallbackTitle="4 Bónus Exclusivos Incluídos"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5C518]">
                  Valor Somado de 112€ · Grátis Hoje
                </p>
                <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Bónus Exclusivos
                </h2>
                <p className="mt-3 text-base text-slate-300 leading-relaxed">
                  Comprados em separado, estes guias de fórmulas DAX, temas visuais e testes técnicos custariam mais de 110€. Ao garantires o acesso hoje por 9,90€, recebes os 4 bónus sem pagar mais um cêntimo.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BONUSES.map((bonus, idx) => (
                <div
                  key={bonus.id}
                  className="p-6 rounded-2xl bg-[#16223C] border border-[#263659] shadow-[var(--shadow-card)] flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#22C55E]">
                        Bónus 0{idx + 1}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                        <span className="text-slate-400 line-through">{bonus.retailValue}</span>
                        <span className="font-bold text-[#F5C518]">· Hoje: 0,00€</span>
                      </div>
                    </div>

                    <h3 className="mt-3 text-xl font-extrabold text-white">{bonus.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {bonus.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#263659] flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F5C518]">
                    <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{bonus.outcome}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. DEPOIMENTOS */}
        <section id="depoimentos" className="bg-[#101A2E] px-4 sm:px-6 py-16 sm:py-20 border-b border-[#263659]/70">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#22C55E]">
                Resultados Reais no Mercado Português
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Depoimentos de Quem Aplicou o Método
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Profissionais em Lisboa, Porto e Braga que deixaram os relatórios manuais e passaram a dominar Excel e Power BI no dia a dia.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {MARKET_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="p-6 rounded-2xl bg-[#0B1221] border border-[#263659]"
                >
                  <p className="text-3xl sm:text-4xl font-black text-[#22C55E] font-mono tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.id}
                  className="p-6 rounded-2xl bg-[#16223C] border border-[#263659] shadow-[var(--shadow-card)] flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-mono font-semibold text-[#F5C518]">
                      {t.city} · {t.company}
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      <span className="font-semibold text-slate-200">Antes: </span>
                      {t.before}
                    </p>
                    <p className="text-sm text-white font-medium leading-relaxed">
                      “{t.outcome}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#263659] flex items-center gap-3.5">
                    {t.avatar ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-[#F5C518]/50 shrink-0">
                        <ResilientImage
                          src={t.avatar}
                          alt={`Retrato de ${t.name}, ${t.role}`}
                          fallbackTitle={t.initials}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#0B1221] border border-[#22C55E]/50 flex items-center justify-center font-mono font-bold text-sm text-[#22C55E] shrink-0">
                        {t.initials}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-extrabold text-white">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SECÇÃO DE OFERTA */}
        <section
          id="oferta"
          style={{ backgroundImage: 'var(--gradient-hero)' }}
          className="px-4 sm:px-6 py-16 sm:py-20 border-b border-[#263659]/70"
        >
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5C518]">
              Secção de Oferta · Compara Antes de Decidir
            </p>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Dois cursos + 100 Templates pelo preço de um almoço.
            </h2>

            {/* 3-Column Market Comparison */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 text-left items-stretch">
              {MARKET_COMPARISON.map((col) => (
                <div
                  key={col.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between ${
                    col.highlighted
                      ? 'order-first lg:order-none bg-[#16223C] border-2 border-[#F5C518] shadow-[var(--shadow-gold)]'
                      : 'bg-[#16223C]/70 border border-[#263659] opacity-85'
                  }`}
                >
                  <div>
                    {col.highlighted && (
                      <p className="text-xs font-mono font-extrabold tracking-widest text-[#F5C518] uppercase">
                        Melhor Opção · Acesso Total
                      </p>
                    )}
                    <h3 className="mt-2 text-lg font-extrabold text-white">{col.title}</h3>
                    <p
                      className={`mt-2 text-3xl font-black font-mono tabular-nums ${
                        col.highlighted ? 'text-[#F5C518]' : 'text-slate-400 line-through'
                      }`}
                    >
                      {col.price}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm">
                      {col.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 ${
                            col.highlighted ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          <span
                            className={`font-bold ${
                              col.highlighted ? 'text-[#22C55E]' : 'text-slate-500'
                            }`}
                            aria-hidden="true"
                          >
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {col.highlighted && (
                    <a
                      href="#oferta-checkout"
                      style={{ backgroundImage: 'var(--gradient-gold)' }}
                      className="mt-6 w-full py-3.5 px-5 rounded-xl text-center text-sm font-extrabold text-[#0B1221] shadow-[var(--shadow-gold)] hover:brightness-105 block"
                    >
                      Garantir por 9,90€
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Offer Price Box with Visual Bundle Preview */}
            <div id="oferta-checkout" className="mx-auto mt-12 max-w-3xl rounded-3xl border border-[#F5C518]/50 bg-[#16223C] p-6 sm:p-10 shadow-[var(--shadow-gold)]">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
                <div className="rounded-lg overflow-hidden border border-[#263659] aspect-[4/3]">
                  <ResilientImage
                    src={COURSE_IMAGES.coursePlatform}
                    alt="Aulas práticas na plataforma"
                    fallbackTitle="Aulas"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#263659] aspect-[4/3]">
                  <ResilientImage
                    src={COURSE_IMAGES.templatesGrid}
                    alt="+100 Templates prontos"
                    fallbackTitle="+100 Templates"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#263659] aspect-[4/3]">
                  <ResilientImage
                    src={COURSE_IMAGES.bonusBundle}
                    alt="4 Bónus exclusivos"
                    fallbackTitle="Bónus"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#263659] aspect-[4/3]">
                  <ResilientImage
                    src={COURSE_IMAGES.certificate}
                    alt="Certificado de conclusão"
                    fallbackTitle="Certificado"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                Valor normal: <span className="line-through">197,00€</span>
              </p>
              <p className="mt-2 text-sm font-bold tracking-widest text-[#F5C518] uppercase">
                Hoje Pagas Apenas
              </p>
              <p className="mt-1 text-6xl sm:text-7xl font-black text-[#F5C518] font-mono tabular-nums">
                9,90€
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Pagamento único · Sem mensalidades · Acesso vitalício e imediato
              </p>

              <div className="mt-8 max-w-xl mx-auto">
                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
                    if (typeof fbq === 'function') {
                      fbq('track', 'InitiateCheckout', { value: 9.9, currency: 'EUR' });
                    }
                  }}
                  style={{ backgroundImage: 'var(--gradient-gold)' }}
                  className="w-full flex items-center justify-center gap-3 rounded-xl px-6 py-5 text-base sm:text-lg font-extrabold tracking-tight text-[#0B1221] shadow-[var(--shadow-gold)] hover:brightness-105 active:scale-[0.98] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C518]"
                >
                  <span>{HERO_COPY.ctaLabel}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
                <p className="mt-3 text-xs text-slate-400">
                  MB Way · Cartão · Multibanco · Acesso imediato após confirmação
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. GARANTIA */}
        <section id="garantia" className="bg-[#0B1221] px-4 sm:px-6 py-16 sm:py-20 border-b border-[#263659]/70">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-3xl bg-[#16223C] border border-[#22C55E]/40 p-8 sm:p-10 text-center shadow-[var(--shadow-card)]">
              <div className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#22C55E] text-[#22C55E]">
                <span className="text-2xl font-black font-mono tabular-nums">30</span>
                <span className="text-[10px] font-bold tracking-widest uppercase">dias</span>
              </div>

              <p className="mt-5 text-xs font-mono font-bold tracking-widest text-[#22C55E] uppercase">
                Garantia de 30 dias – Risco Zero
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                Testa o curso e os +100 templates sem risco nenhum.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
                Entra hoje, assiste às aulas e aplica os modelos nos teus próprios ficheiros durante 30 dias completos. Se não sentires que vale 20 vezes o valor pago, basta enviares um e-mail e devolvemos 100% dos teus 9,90€ sem perguntas nem burocracias.
              </p>

              <div className="mt-8 max-w-md mx-auto">
                <a
                  href="#oferta"
                  style={{ backgroundImage: 'var(--gradient-gold)' }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm sm:text-base font-extrabold tracking-tight text-[#0B1221] shadow-[var(--shadow-gold)] hover:brightness-105 active:scale-[0.98] transition-all duration-150"
                >
                  <span>{HERO_COPY.ctaLabel}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="faq" className="bg-[#101A2E] px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-center">
              Perguntas Frequentes (FAQ)
            </h2>

            <div className="mt-8 divide-y divide-[#263659] border border-[#263659] rounded-2xl bg-[#16223C] overflow-hidden">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#F5C518]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 max-w-md mx-auto text-center">
              <a
                href="#oferta"
                style={{ backgroundImage: 'var(--gradient-gold)' }}
                className="w-full flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm sm:text-base font-extrabold tracking-tight text-[#0B1221] shadow-[var(--shadow-gold)] hover:brightness-105 active:scale-[0.98] transition-all duration-150"
              >
                <span>{HERO_COPY.ctaLabel}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-2.5 text-xs text-slate-400">
                Acesso imediato · Pagamento único de 9,90€ · Garantia de 30 dias
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#080D18] border-t border-[#263659]/70 px-5 py-9 text-center text-sm text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Excel + Power BI Pro — Do Zero ao Profissional. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-xs">
            <a href="#conteudo" className="hover:text-[#F5C518] transition-colors">
              O que recebes
            </a>
            <a href="#bonus" className="hover:text-[#F5C518] transition-colors">
              Bónus
            </a>
            <a href="#depoimentos" className="hover:text-[#F5C518] transition-colors">
              Depoimentos
            </a>
            <a href="#oferta" className="hover:text-[#F5C518] transition-colors">
              Oferta 9,90€
            </a>
            <a href="#faq" className="hover:text-[#F5C518] transition-colors">
              FAQ
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Compact Sticky Bar (< 10% viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#263659] bg-[#0B1221]/95 px-4 py-2.5 backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          <div className="leading-tight shrink-0">
            <p className="text-[10px] text-slate-400 line-through font-mono tabular-nums">
              197,00€
            </p>
            <p className="text-lg font-black text-[#F5C518] font-mono tabular-nums">
              9,90€
            </p>
          </div>
          <a
            href="#oferta"
            style={{ backgroundImage: 'var(--gradient-gold)' }}
            className="flex-1 py-2.5 px-4 rounded-lg text-center text-xs font-extrabold text-[#0B1221] shadow-[var(--shadow-gold)] whitespace-nowrap"
          >
            Garantir Curso + 100 Templates
          </a>
        </div>
      </div>
    </div>
  );
}
