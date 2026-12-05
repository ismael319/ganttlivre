import { useState } from 'react';
import { Calendar, Printer, FileSpreadsheet, Upload, Download, CalendarDays, CalendarRange } from 'lucide-react';
import type { Granularidade } from '@/lib/gantt/histograma';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { parseDate, toISODate, startOfWeek } from '@/lib/gantt/dates';

type Props = {
  granularidade: Granularidade;
  onGranularidadeChange: (g: Granularidade) => void;
  onPrint: () => void;
  onExportExcel: () => void;
  onImportExcel: () => void;
  onImportCronograma: () => void;
  filtroDataInicio: Date | null;
  onFiltroDataInicioChange: (d: Date | null) => void;
};

export function Toolbar({
  granularidade,
  onGranularidadeChange,
  onPrint,
  onExportExcel,
  onImportExcel,
  onImportCronograma,
  filtroDataInicio,
  onFiltroDataInicioChange,
}: Props) {
  const [excelMenuOpen, setExcelMenuOpen] = useState(false);
  const [periodoMenuOpen, setPeriodoMenuOpen] = useState(false);
  const granOptions: { value: Granularidade; label: string; icon: typeof Calendar }[] = [
    { value: 'dia', label: 'Dia', icon: Calendar },
    { value: 'semana', label: 'Semana', icon: CalendarDays },
    { value: 'mes', label: 'Mês', icon: CalendarDays },
  ];

  return (
    <TooltipProvider delayDuration={300}>
    <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50 px-2 py-2 dark:border-slate-700 dark:bg-slate-800 sm:px-3">
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onImportCronograma}
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white sm:min-h-0"
          >
            <Calendar size={16} /> Cronograma
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">
          Busca atividades no(s) cronograma(s) do projeto (importado via XML) pra trazer pro Gantt Livre
          do cenário atual.
        </TooltipContent>
      </Tooltip>
      <div className="w-px h-6 bg-gray-200 dark:bg-slate-700" />
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onPrint}
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white sm:min-h-0"
          >
            <Printer size={16} /> Imprimir
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">Imprime a visão atual do Gantt (barras, equipes e período visível).</TooltipContent>
      </Tooltip>
      <div className="relative">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => setExcelMenuOpen((v) => !v)}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white sm:min-h-0"
            >
              <FileSpreadsheet size={16} /> Excel
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs">Importa ou exporta as atividades do cenário atual em planilha .xlsx.</TooltipContent>
        </Tooltip>
        {excelMenuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setExcelMenuOpen(false)} />
            <div className="absolute left-0 top-full mt-1 z-20 w-52 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg py-1">
              <button
                onClick={() => { onImportExcel(); setExcelMenuOpen(false); }}
                className="w-full flex items-center gap-2 text-xs text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 text-left"
              >
                <Upload size={14} /> Importar Excel
              </button>
              <button
                onClick={() => { onExportExcel(); setExcelMenuOpen(false); }}
                className="w-full flex items-center gap-2 text-xs text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 text-left"
              >
                <Download size={14} /> Exportar Excel
              </button>
            </div>
          </>
        )}
      </div>
      <div className="w-px h-6 bg-gray-200 dark:bg-slate-700" />
      <div className="relative">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => setPeriodoMenuOpen((v) => !v)}
              className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors sm:min-h-0 ${
                filtroDataInicio
                  ? 'bg-blue-600 text-white hover:bg-blue-500'
                  : 'text-gray-600 dark:text-slate-200 hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-slate-700 dark:hover:text-white'
              }`}
            >
              <CalendarRange size={16} /> Período
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs">
            Esconde o passado distante — mostra o Gantt só a partir da data escolhida.
          </TooltipContent>
        </Tooltip>
        {periodoMenuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setPeriodoMenuOpen(false)} />
            <div className="absolute left-0 top-full mt-1 z-20 w-60 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-slate-400">
                Ver a partir de
              </p>
              <div className="flex flex-col gap-2 mb-3">
                <button
                  onClick={() => { onFiltroDataInicioChange(startOfWeek(new Date())); setPeriodoMenuOpen(false); }}
                  className="min-h-10 rounded-md bg-gray-100 px-3 py-2 text-left text-xs text-gray-700 transition-colors hover:bg-gray-200 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
                >
                  Semana atual
                </button>
                <input
                  type="date"
                  value={filtroDataInicio ? toISODate(filtroDataInicio) : ''}
                  onChange={(e) => { if (e.target.value) onFiltroDataInicioChange(parseDate(e.target.value)); }}
                  className="min-h-11 rounded-lg border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white sm:min-h-0 sm:text-xs"
                />
              </div>
              <button
                onClick={() => { onFiltroDataInicioChange(null); setPeriodoMenuOpen(false); }}
                disabled={!filtroDataInicio}
                className="min-h-10 w-full rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600"
              >
                Mostrar tudo (limpar filtro)
              </button>
            </div>
          </>
        )}
      </div>
      <div className="w-px h-6 bg-gray-200 dark:bg-slate-700" />
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex shrink-0 items-center gap-1">
            {granOptions.map((opt) => {
              const Icon = opt.icon;
              const active = granularidade === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => onGranularidadeChange(opt.value)}
                  className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors sm:min-h-0 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 dark:text-slate-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon size={16} /> {opt.label}
                </button>
              );
            })}
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">
          Muda a resolução do eixo do tempo do Gantt e do histograma abaixo (dia, semana ou mês).
        </TooltipContent>
      </Tooltip>
    </div>
    </TooltipProvider>
  );
}
