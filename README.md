# Gantt Livre

Módulo **Gantt Livre** copiado do projeto `SIGA-Solucoes`.

## Conteúdo

- `src/pages/GanttChart.tsx` — página do módulo (`/dashboard/gantt`)
- `src/components/gantt/` — componentes do Gantt (gráfico, toolbar, equipes, histograma, cenários, importação etc.)
- `src/lib/gantt/` — lógica/estado (store, datas, histograma, integração Supabase, migrations)

## Observações

- Este repositório contém **apenas o módulo** (extraído do SIGA-Solucoes), não a aplicação completa.
- Para rodar dentro de uma aplicação React/Vite como no projeto original, ele depende de partes que não foram copiadas, como:
  - componentes UI (`@/components/ui/*`, ex.: button, dialog, input, select, tabs, tooltip, etc.)
  - `@/contexts/AuthContext`
  - `@/components/PageHeader`
  - cliente Supabase (`@/lib/supabase/client`)
  - configuração do app (Vite, Tailwind, TypeScript, rotas, etc.)
- O arquivo `src/lib/gantt/migrations.sql` inclui a referência de schema/migração usada pelo módulo.
