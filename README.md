# Liberato Quest 2026 — Concurso Professor de Sociologia (PWA)

Aplicativo web progressivo (PWA) 100% *vanilla* (HTML, CSS e JavaScript puro, sem etapa de build nem dependências externas) desenvolvido para preparação ao concurso da **Fundação Liberato 2026** (banca Legalle Concursos).

## O que o aplicativo inclui (v19)

- **2.155 questões comentadas** distribuídas entre Português (760), Legislação (420) e Conhecimentos Específicos — Didática e Sociologia (975), com 100% de alinhamento temático por eixo.
- **110 micro-aulas temáticas** (34 de Português, 26 de Legislação e 50 de Específicas) no padrão didático *Conceito → Mecanismo → Pegadinha → Mini-exemplo → Resumo de bolso*, acompanhadas de extras comparativos e analogias práticas.
- **Motor anti-repetição entre sessões:** prioridade estrita a questões inéditas (`seen === 0`), histórico persistente das últimas 80 questões, *follow-up* temático não determinístico e Caça-Erros/Revisão com substituição real por outra questão do mesmo tema.
- **Painel estatístico recalibrado:** projeção de nota baseada na acurácia real por área com prior conservador, indicador de **Prontidão Competitiva** e probabilidade binomial realista de gabarito.
- **Modo offline confiável e controle seguro de atualizações:** pré-cache *cache-first* com `{ ignoreSearch: true }`, aviso de nova versão sem interromper simulados ativos e tela automática *"O que há de novo"* ao abrir o app após uma atualização.

## Estrutura de arquivos

```text
index.html               Interface SPA, diálogos e carregamento versionado (?v=19)
styles.css               Tema claro/escuro com contraste WCAG AA e fallback para navegadores antigos
app.js                   Motor adaptativo, anti-repetição, revisão, estatísticas e ciclo do PWA
questions_data.js        Banco completo de 2.155 questões com lessonId validado
lessons_data.js          35 micro-aulas base refinadas
lessons_data_part2.js    75 micro-aulas avançadas e desmembradas por subtema
lessons_extras.js        Recursos extras (Saiba mais, Comparações, Analogias) — parte 1
lessons_extras_part2.js  Recursos extras — parte 2
sw.js                    Service Worker (cache-first para estáticos + network-first para HTML)
manifest.webmanifest     Metadados de instalação PWA
icon*.png / icon.svg     Ícones do aplicativo (any + maskable)
```

## Como publicar no GitHub Pages

1. Faça commit e push dos arquivos na branch `main`.
2. No GitHub, acesse **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e pasta `/ (root)`, e salve.
4. Adicione a URL gerada (`https://rafbennertz84.github.io/liberato-quest-2026/`) na seção **About** do repositório.

## Como publicar uma nova versão no futuro

Sempre que alterar código, estilos ou bancos de dados:
1. Incremente o número da versão (ex.: `v19` → `v20`) em três locais:
   - `APP_VERSION` no topo de `app.js` (e adicione o resumo no objeto `CHANGELOG`)
   - `CACHE_NAME` no topo de `sw.js`
   - Query strings `?v=20` em `index.html`
2. Faça push para `main`. Ao abrir o app, os usuários receberão o aviso seguro de atualização e o resumo das novidades.
