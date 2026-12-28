# Liberato Quest 2026 — Preparatório Adaptativo (PWA)

Aplicativo web progressivo (PWA) 100% *vanilla* (**HTML, CSS e JavaScript puro**, sem etapa de *build*, sem frameworks e sem dependências externas) desenvolvido para preparação de alta performance ao **Concurso Público nº 001/2026 da Fundação Escola Técnica Liberato Salzano Vieira da Cunha** — cargo de **Analista Educacional — Professor de Sociologia** (banca **Legalle Concursos**).

Funciona diretamente no navegador (desktop e celular), pode ser instalado na tela inicial como aplicativo nativo, opera **offline** após o primeiro carregamento e mantém todo o progresso do estudante salvo localmente com backup/restauração em JSON.

**Versão atual:** `v35`  
**Publicação (GitHub Pages):** `https://rafbennertz84.github.io/liberato-quest-2026/`

---

## 1. Principais objetivos do aplicativo

1. **Estudar com foco proporcional ao peso real da prova:** direcionar energia para Conhecimentos Específicos (**77,8% da nota total**) sem descuidar dos mínimos eliminatórios de **50%** em Língua Portuguesa e Legislação.
2. **Quebrar a barreira do jargão gramatical ("gramatiquês"):** traduzir regras de Português para linguagem direta, visual e aplicável na hora da prova, mantendo a explicação técnica oficial da banca acessível em um toque.
3. **Viabilizar constância diária em sessões curtas (*mobile-first*):** oferecer pacotes cronometrados de `10` a `60` minutos, micro-aulas em cartões progressivos e desafios de `5` ou `10` questões que cabem na rotina real de trabalho.
4. **Transformar erros em prioridade automática:** diagnosticar gargalos por área e tema em tempo real, reforçar pontos com erros recorrentes e impedir a repetição precoce de questões já vistas.
5. **Servir como molde reutilizável para novos editais:** toda a arquitetura separa motor (`app.js`), interface (`index.html`/`styles.css`) e conteúdo (`questions_data.js`, `lessons_data*.js`, `lessons_extras*.js`), permitindo replicar o sistema para qualquer outro concurso público sem servidor nem custos de hospedagem.

---

## 2. O Edital do Concurso (Referência Oficial)

- **Órgão:** Fundação Escola Técnica Liberato Salzano Vieira da Cunha (Novo Hamburgo/RS)
- **Edital:** Concurso Público nº 001/2026
- **Cargo:** Analista Educacional — Professor de Sociologia (Padrão IV, nível superior, regime CLT / empregado público, jornada padrão de 40h — Lei RS nº 14.498/2014)
- **Banca examinadora:** Legalle Concursos
- **Data prevista da prova objetiva:** `07/03/2027`

### Estrutura e pesos da Prova Objetiva (60 questões / 90 pontos)

| Disciplina | Questões na Prova | Peso por Questão | Pontuação Máxima | Participação na Nota | Mínimo Eliminatório | Cobertura no App (v35) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Língua Portuguesa** | 10 | 1,00 pt | 10,0 pts | 11,1% | 5 acertos (50%) | 760 questões • 40 aulas |
| **Legislação** | 10 | 1,00 pt | 10,0 pts | 11,1% | 5 acertos (50%) | 420 questões • 26 aulas |
| **Conhecimentos Específicos** | 40 | 1,75 pt | 70,0 pts | 77,8% | 20 acertos (50%) | 1.140 questões • 56 aulas |
| **Total** | **60** | — | **90,0 pts** | **100%** | **45,0 pts (50%) + mínimos por área** | **2.320 questões • 122 aulas** |

### Conteúdo programático coberto (100% do edital)

- **Língua Portuguesa (`760` questões | `40` micro-aulas):** dividido em *Base de Gramática*, *Português A*, *Português B*, *Português C1*, *Português C2* e *Português Integrado* (aplicação de regras gramaticais em frases reais de Sociologia e das 13 leis do edital). Abrange interpretação, coesão, implícitos, léxico/parônimos, ortografia e acentuação, classes de palavras e pronomes, colocação pronominal, vozes verbais, concordância verbal e nominal, regência, crase, pontuação e sintaxe das orações.
- **Legislação (`420` questões | `26` micro-aulas):** cobertura integral das **13 normas do edital** — Lei RS nº 14.498/2014 (Plano de Empregos da Liberato), Decreto RS nº 52.101/2014 (Estatuto da Fundação Liberato), Constituição Federal/88 (Arts. 37 e 205–214), CLT + Reforma Trabalhista (Lei nº 13.467/2017), Estatuto da Igualdade Racial Federal (Lei nº 12.288/2010), Estatuto Estadual de Igualdade Racial do RS (Lei RS nº 13.694/2011), Lei Maria da Penha (Lei nº 11.340/2006), LBI (Lei nº 13.146/2015), ECA (Lei nº 8.069/1990), LDB (Lei nº 9.394/1996), PNEPT (Decreto nº 12.603/2025), BNCC e LGPD (Lei nº 13.709/2018).
- **Conhecimentos Específicos (`1.140` questões | `56` micro-aulas):**
  - **Didática (`315` questões):** pensadores e história da educação, Paulo Freire, Dermeval Saviani, Piaget, Vygotsky, currículo integrado, interdisciplinaridade e avaliação (diagnóstica, formativa/mediadora e somativa).
  - **Sociologia (`825` questões, sendo `307` de Nível 3):** Clássicos (Durkheim, Weber e Marx), Contemporâneos (Bourdieu, Escola de Frankfurt e teorias recentes), Sociologia do Trabalho (Taylorismo, Fordismo, Toyotismo e plataformas), Sociologia Brasileira e Metodologia de Ensino (OCEM: estranhamento e desnaturalização).

---

## 3. Funcionalidades do aplicativo (v35)

A interface é organizada em **3 abas principais** na barra inferior (`🗺️ Mapa`, `📚 Aulas (122)` e `⚡ Arena`), além do menu `⚙️ Configurações e Progresso` no topo.

### 3.1. 🗺️ Mapa (Tela Inicial e Estudo Guiado)
- **Painel de Status da Prova:** contagem regressiva até `07/03/2027` e projeção automática da pontuação estimada na escala oficial de **90 pontos**, calculada com os pesos reais do edital.
- **Sequência Recomendada (3 passos):** recomenda dinamicamente os próximos passos de estudo com base no desempenho real do usuário.
- **Acessos rápidos de alta aderência:**
  - **`⚡ Desafio Rápido (5q)`:** bateria expressa para revisar em poucos minutos.
  - **`⚡ Relâmpago de Intuição (2 opções)`:** 32 micro-desafios binários rápidos para automatizar concordância nominal/verbal, crase, partícula *"se"*, colocação pronominal, uso dos porquês, vírgula e regência.
- **Pacotes cronometrados por tempo disponível:** sessões de `10`, `15`, `20`, `30`, `45` e `60` minutos (incluindo Simulado Estratégico de 30q proporcional ao peso do edital).
- **Modos focados por disciplina:** Base de Gramática, Português, Português Integrado, Foco em Específicas, Foco em Legislação e Simulado Legalle (30q).

### 3.2. 📚 Aulas (122 Micro-aulas) e Diagnóstico de Gargalos
- **Plano Progressivo (Fases 1 → 3):** trilha ordenada da base ao aprofundamento, com filtros por área (*Todas*, *Português*, *Legislação*, *Específicas*).
- **Estrutura didática padronizada:** todas as 122 aulas começam pelo cartão **`0. Aquecimento — Na Prática (Sem Jargão)`**, evoluem para regras, exemplos e armadilhas da banca, e terminam com desafio imediato de 5 ou 10 questões do próprio tema.
- **Recursos interativos no leitor:** glossário clicável universal (Português, Sociologia, Didática e Legislação), abas extras (*Saiba mais*, *Estratégia alternativa* e *Analogias*) e salvamento automático do bloco exato em leitura (`readerBookmarks`).
- **Diagnóstico de Gargalos unificado em `📚 Aulas (122) → 🔥 Prioritárias`:**
  - Resumo de precisão geral e cobertura/desempenho por área;
  - Lista dos **Top 5 temas com mais erros**, com botão direto **`⚡ Treinar (5q)`** em cada gargalo;
  - Botão **`🎯 Ataque aos Gargalos (10q)`**, que monta uma bateria cirúrgica com **60% de questões dos temas críticos**, **25% de temas com menor cobertura** e **15% de manutenção**;
  - Atalho direto para **Exportar Progresso (JSON)**.

### 3.3. ⚡ Arena de Desafios & Simulados
- **`🌊 Corrida em Flow (Relógio Vivo)`:** desafio dinâmico com contagem regressiva e pontuação contínua.
- **`💀 Morte Súbita`:** 1 única vida para testar consistência sob pressão.
- **`⚡ Sprint Relâmpago (15q / 3 min)`:** treino de velocidade e leitura objetiva.
- **`🏆 Simulado Oficial Liberato (60q)`:** reproduz exatamente a prova real (`10 PT + 10 LEG + 40 ESP`, total de `90 pts`) e verifica automaticamente os **mínimos eliminatórios** do Edital nº 001/2026 (`≥ 5` em PT, `≥ 5` em LEG, `≥ 20` em ESP e `≥ 45 pts` no total).
- **`⚖️ Maratona das 13 Leis (26q)`:** 2 questões de cada uma das 13 normas do edital.
- **`🎯 Caça-Erros Intensivo`:** revisão focada nas questões marcadas para revisão, com bônus de `+150 XP`.

### 3.4. Didática Sem Jargão nos Feedbacks de Português (`760/760` questões)
Recurso mantido **exclusivamente nos feedbacks das respostas** (corretas e incorretas) de Língua Portuguesa, sem poluir o menu geral de configurações:
- **Modo "Sem Gramatiquês" + alternância em 1 toque:** apresenta a explicação direta em português claro e mantém a explicação oficial da banca recolhida em acordeão clicável (com botão para alternar para o **Modo Técnico** quando desejado).
- **Blindagem por domínio gramatical (`PT_LESSON_DOMAINS`):** garante que cada questão só exiba dicas do seu próprio tema gramatical (zero contaminação cruzada entre crase, concordância, regência, pontuação etc., com cobertura `40/40` das aulas de Português).
- **🔬 Raio-X Visual da Frase:** segmenta a frase em blocos coloridos por função para facilitar a visualização imediata da estrutura.
- **⚖️ Contraste Direto:** compara explicitamente `❌ Fala cotidiana` vs. `✅ Padrão da prova`.
- **🔄 Teste da Troca Interativo + Mini-Fluxograma (Sim/Não):** ensina testes práticos de substituição e decisão rápida para resolver a questão sem decorar nomenclatura excessiva.

### 3.5. Motor Estatístico, Gamificação e Engenharia PWA
- **Motor Adaptativo (Elo por área):** ajusta a dificuldade das questões conforme a evolução do usuário.
- **Alinhamento integral questão–explicação–aprofundamento (v35):** todas as 2.320 questões auditadas com 189 aprofundamentos didáticos completos (`deepNote`) que cobrem explicitamente todos os autores e conceitos citados em cada enunciado (como Simmel, Tocqueville + Durkheim, Polanyi + Esping-Andersen, Saviani + Frigotto + Ciavatta, Goffman, Fraser, Mills, Sen, Latour, Montessori, Freinet e Gardner), sem necessidade de ocultação por trava.
- **Anti-repetição de 200 questões (`RECENT_HISTORY_LIMIT = 200`)** e **Reforço Anti-Erro Recorrente (`🛡️`)** para questões erradas 2 ou mais vezes.
- **Alternância equilibrada das letras corretas (A–E):** distribuidor anti-sequência (`pickBalancedAnswerSlot` e `buildBalancedOptionIndices`) que elimina repetições consecutivas da mesma letra e efeito gangorra (`A-B-A`), preservando distribuição uniforme (~20% por alternativa).
- **Gamificação e acessibilidade:** sistema de XP, ofensiva diária (*streak*), medalhas, tema claro/escuro com contraste WCAG AA e persistência completa em `localStorage` com exportação/importação JSON.
- **Service Worker sem conflito de cache (`sw.js`):** estratégia **network-first** (`cache: "no-cache"`) para HTML, JS, CSS e manifesto (com fallback offline para cache) e **cache-first** apenas para ícones estáticos, além de `skipWaiting()` e `clients.claim()` imediatos e modal automático *"O que há de novo"* a cada nova versão.

---

## 4. Arquitetura e estrutura de arquivos

```text
index.html               Interface SPA (Mapa, Aulas, Arena, Leitor, Quiz, Relâmpago e Configurações) com versionamento (?v=35)
styles.css               Estilos mobile-first, tema claro/escuro (WCAG AA) e componentes visuais (Raio-X, Contraste, Fluxograma)
app.js                   Motor adaptativo, anti-repetição (200q), alternância A–E, feedbacks de Português, Simulado Oficial e ciclo PWA
questions_data.js        Banco completo de 2.320 questões auditadas (window.LIBERATO_QUESTIONS)
lessons_data.js          Micro-aulas base — Parte 1 (window.LIBERATO_LESSONS)
lessons_data_part2.js    Micro-aulas avançadas e desmembradas — Parte 2 (complementa até 122 aulas)
lessons_extras.js        Extras pedagógicos (Saiba mais, Estratégia alternativa, Analogias) — Parte 1
lessons_extras_part2.js  Extras pedagógicos — Parte 2
sw.js                    Service Worker (network-first para código/dados + cache-first para ícones)
manifest.webmanifest     Metadados de instalação PWA (nome, ícones any/maskable, cores, modo standalone)
icon*.png / icon.svg     Ícones do aplicativo (192px, 512px, Apple Touch Icon e SVG)
README.md                Documentação completa do projeto e guia de replicação
```

---

## 5. Como replicar este aplicativo para novos editais

Como o projeto é 100% estático (HTML/CSS/JS puro), você pode criar uma versão dedicada para qualquer outro concurso público em poucos passos, sem precisar configurar banco de dados, backend ou ferramentas de *build*.

### Passo 1 — Duplicar o repositório
1. Crie um novo repositório no GitHub (ex.: `concurso-prefeitura-2027`) ou faça um *fork* / cópia local dos arquivos deste repositório.
2. Mantenha a estrutura de arquivos na raiz para facilitar a publicação imediata no GitHub Pages.

### Passo 2 — Mapear a estrutura do novo edital
Antes de editar o código, defina em uma tabela simples:
- **Identificação:** nome do órgão, cargo, banca, número do edital e data da prova;
- **Disciplinas (`subject`):** ex. `portugues`, `legislacao`, `especificas` (ou novas chaves, como `raciocinio_logico`, `informatica`);
- **Módulos (`module`):** subdivisões temáticas de cada disciplina;
- **Regra da prova objetiva:** quantidade de questões por disciplina, peso de cada questão, nota máxima e mínimos eliminatórios.

### Passo 3 — Substituir os bancos de dados mantendo os schemas

#### 3.1. Banco de questões (`questions_data.js`)
O arquivo expõe o array global `window.LIBERATO_QUESTIONS`. Cada questão deve seguir esta estrutura:

```javascript
window.LIBERATO_QUESTIONS = [
  {
    "id": "ESP_01_01",
    "subject": "especificas",               // chave da área (ex.: portugues, legislacao, especificas)
    "module": "Didática",                   // deve existir no array MODULES de app.js
    "skillTag": "didatica_pedagogia",       // chave de SKILL_DEEP_GUIDES em app.js
    "topic": "Tópico a — Pensadores da educação",
    "passage": "",                          // texto-base opcional (comum em Português)
    "prompt": "Enunciado da questão...",
    "options": [
      "Alternativa A",
      "Alternativa B",
      "Alternativa C",
      "Alternativa D",
      "Alternativa E"
    ],
    "answer": 4,                            // índice da correta (0 a 4)
    "explanation": "Explicação fundamentada no gabarito oficial.",
    "difficulty": 1,                        // 1 (base), 2 (intermediário) ou 3 (avançado)
    "baseRating": 1000,                     // rating Elo base (ex.: 1000, 1200, 1450)
    "lessonId": "esp_26_didatica_paulo_freire_saviani", // DEVE corresponder a um id em ALL_LESSONS
    "wrongReasons": [                       // 5 posições (a posição do gabarito fica vazia "")
      "Por que A está errada...",
      "Por que B está errada...",
      "Por que C está errada...",
      "Por que D está errada...",
      ""
    ]
  }
];
```

> **Boas práticas:** garanta `options.length === 5`, `wrongReasons.length === 5`, `answer` entre `0` e `4`, e `lessonId` apontando para uma micro-aula válida.

#### 3.2. Micro-aulas (`lessons_data.js` e `lessons_data_part2.js`)
As aulas alimentam o array global `window.LIBERATO_LESSONS`:

```javascript
window.LIBERATO_LESSONS = [
  {
    "id": "leg_01_lei_organica",
    "area": "Legislação",
    "title": "Lei 01/10: Lei Orgânica do Município",
    "subtitle": "Competências, organização dos poderes e regras de prova",
    "filter": {
      "modules": ["Legislação"],
      "promptKeywords": ["lei orgânica", "município", "competência"],
      "fallbackModule": "Legislação"
    },
    "cards": [
      {
        "heading": "0. Aquecimento — Na Prática (Sem Jargão)",
        "body": "Explicação intuitiva do tema antes dos artigos e termos técnicos."
      },
      {
        "heading": "1. Regras e prazos que mais caem",
        "body": "Síntese direta dos dispositivos cobrados pela banca."
      }
    ]
  }
];
```

#### 3.3. Extras pedagógicos (`lessons_extras.js` e `lessons_extras_part2.js`)
Mapeiam cada `lesson.id` para três blocos de reforço no leitor (`window.LIBERATO_LESSON_EXTRAS`):

```javascript
window.LIBERATO_LESSON_EXTRAS = {
  "leg_01_lei_organica": {
    "more": "Aprofundamento normativo e detalhes frequentes da banca.",
    "altStrategy": "Atalho mental ou regra de memorização rápida.",
    "analogies": "Analogia cotidiana para fixar o conceito sem decoreba."
  }
};
```

### Passo 4 — Ajustar os pontos de configuração no código

| Arquivo | O que atualizar para o novo concurso |
| :--- | :--- |
| **`app.js`** | 1. **`APP_VERSION`**, **`APP_CHANGELOG`** e **`STORAGE_KEY`** (altere `STORAGE_KEY` para não misturar progresso entre concursos no mesmo navegador).<br>2. **`MODULES`** e **`SKILL_DEEP_GUIDES`** com as áreas e guias do novo edital.<br>3. **`renderExamStatus()`**: atualizar a data da prova (`examDate`) e a fórmula dos pesos oficiais.<br>4. **`simulado_oficial`** (geração da amostra e conferência de aprovação no fechamento da sessão): ajustar quantidades de questões, pesos e mínimos eliminatórios.<br>5. **`PT_LESSON_DOMAINS`** e **`INTUITION_DRILLS`**: reaproveitar integralmente se o novo edital tiver Português, ou ajustar os IDs de aulas correspondentes. |
| **`index.html`** | Título da página (`<title>`), cabeçalho (nome do app, cargo, banca e versão), data/local da prova, textos dos cards de modos/Arena, contagem de aulas/questões nos botões e query strings `?v=1` nos `<link>` e `<script>`. |
| **`manifest.webmanifest`** | `name`, `short_name`, `description`, `theme_color`, `background_color` e ícones do novo projeto. |
| **`sw.js`** | `CACHE_NAME` (ex.: `novo-concurso-v1`) e lista `ASSETS` (todos os arquivos estáticos presentes no repositório). |

### Passo 5 — Checklist de auditoria antes de publicar
Antes de subir a nova versão para o GitHub, execute localmente (na pasta do projeto):

1. **Verificação de sintaxe JavaScript:**
   ```bash
   node --check app.js sw.js questions_data.js lessons_data.js lessons_data_part2.js lessons_extras.js lessons_extras_part2.js
   ```
2. **Teste local no navegador:**
   ```bash
   python3 -m http.server 8000
   ```
   Abra `http://localhost:8000` e valide: carregamento sem erros no console, abertura das 3 abas (`Mapa`, `Aulas`, `Arena`), leitura de uma aula, resposta de uma questão de cada disciplina, `Simulado Oficial` e exportação/importação de progresso JSON.
3. **Integridade referencial:** confirme que 100% dos `lessonId` das questões existem em `window.LIBERATO_LESSONS` e que todos os caminhos listados em `ASSETS` no `sw.js` existem no disco.

---

## 6. Como publicar no GitHub Pages

1. Envie todos os arquivos do projeto para a branch `main` do repositório no GitHub.
2. No repositório, acesse **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, e clique em **Save**.
4. Aguarde cerca de 1 a 2 minutos e acesse o endereço público gerado pelo GitHub Pages.

### Rotina de atualização de versões (evitando conflitos de cache)
Sempre que alterar código, estilos, aulas ou questões:
1. Incremente a versão (ex.: `v35` → `v35`) nos **3 pontos sincronizados**:
   - `APP_VERSION` e `APP_CHANGELOG` no topo de `app.js`;
   - `CACHE_NAME` no topo de `sw.js`;
   - Query strings `?v=36` e rótulo de versão em `index.html`.
2. Faça *commit* e *push* na branch `main`. O Service Worker em modo *network-first* buscará os arquivos novos automaticamente, limpará caches antigos e exibirá o resumo *"O que há de novo"* ao abrir o app.
