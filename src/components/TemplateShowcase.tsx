import { useState } from 'react';
import { Clock, FileSpreadsheet, ArrowUpRight } from 'lucide-react';
import { TEMPLATE_PREVIEWS, COURSE_IMAGES, type TemplatePreview } from '../data/salesData';
import { ResilientImage } from './ResilientImage';

type FilterCategory =
  | 'Todos'
  | 'Financeiro'
  | 'Vendas & CRM'
  | 'Recursos Humanos'
  | 'Logística'
  | 'Marketing';

const CATEGORIES: { label: string; value: FilterCategory }[] = [
  { label: 'Todos (+100)', value: 'Todos' },
  { label: 'Financeiro', value: 'Financeiro' },
  { label: 'Vendas & CRM', value: 'Vendas & CRM' },
  { label: 'Recursos Humanos', value: 'Recursos Humanos' },
  { label: 'Logística', value: 'Logística' },
  { label: 'Marketing', value: 'Marketing' },
];

export function TemplateShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('Todos');

  const filteredTemplates: TemplatePreview[] =
    selectedCategory === 'Todos'
      ? TEMPLATE_PREVIEWS
      : TEMPLATE_PREVIEWS.filter((item) => item.category === selectedCategory);

  return (
    <div
      id="templates"
      className="mt-14 bg-[#16223C] text-white rounded-2xl border border-[#F5C518]/35 p-6 sm:p-10 shadow-[var(--shadow-card)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#F5C518]">
              O Grande Diferencial · Biblioteca Pronta
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              +100 Templates de Dashboards Prontos a Adaptar
            </h3>
            <p className="mt-4 text-slate-300 text-base leading-relaxed">
              Não comeces folhas em branco do zero. Recebes mais de 100 modelos reais em Power BI e Excel já desenhados, com medidas DAX e gráficos configurados. Só ligas a tua base de dados e apresentas.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#263659] aspect-[4/3]">
            <ResilientImage
              src={COURSE_IMAGES.templatesGrid}
              alt="Grelha de templates de dashboards em Power BI e Excel para Finanças, Vendas, RH e Logística"
              fallbackTitle="+100 Templates Executivos Power BI e Excel"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#263659] text-xs text-slate-300 font-mono tabular-nums">
            <span>108 modelos editáveis</span>
            <span aria-hidden="true">·</span>
            <span>Formato .PBIX e .XLSX</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F5C518] font-bold">Incluído nos 9,90€</span>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            <div
              role="tablist"
              aria-label="Filtrar templates por área"
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#0B1221] rounded-xl border border-[#263659]"
            >
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-3 py-2 text-xs font-bold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5C518] ${
                      isActive
                        ? 'bg-[#F5C518] text-[#0B1221]'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredTemplates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="flex flex-col justify-between gap-4 p-4 rounded-xl bg-[#101A2E] border border-[#263659] hover:border-[#F5C518]/60 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                      <span>{tpl.category}</span>
                      <span className="flex items-center gap-1 text-[#22C55E] tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {tpl.setupTime}
                      </span>
                    </div>
                    <h4 className="mt-2 text-base font-bold text-white leading-snug">
                      {tpl.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-300 flex items-center gap-1.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#22C55E] shrink-0" aria-hidden="true" />
                      <span>{tpl.format}</span>
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#263659] text-xs text-slate-300">
                    {tpl.kpis.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#0B1221] border border-[#F5C518]/40">
            <div>
              <p className="text-sm font-bold text-white">
                Estes são apenas {filteredTemplates.length} exemplos dos +100 dashboards que desbloqueias hoje.
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Todos editáveis e prontos para usar imediatamente no teu trabalho.
              </p>
            </div>
            <a
              href="#oferta"
              style={{ backgroundImage: 'var(--gradient-gold)' }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[#0B1221] text-xs sm:text-sm font-extrabold rounded-lg shadow-[var(--shadow-gold)] hover:brightness-105 transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Desbloquear +100 Templates</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
