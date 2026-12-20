// Micro-aulas fragmentadas cobrindo 100% dos temas do Edital nº 001/2026 (Fundação Liberato)
window.LIBERATO_LESSONS = [
  // ================= PORTUGUÊS (6 AULAS) =================
  {
    id: "pt_01_interpretacao",
    area: "Português",
    title: "Interpretação, Coesão, Implícitos e Figuras",
    subtitle: "Como ler textos sem cair em extrapolações",
    filter: { skillTags: ["interpretacao_coesao"], fallbackModule: "Português A" },
    cards: [
      {
        heading: "1. Ideia Central vs. Detalhe",
        body: "O assunto é o tema em uma frase curta ('O texto fala sobre...'). A ideia principal costuma estar na 1ª ou na última frase do parágrafo. Exemplos e dados estatísticos são ideias secundárias que apoiam a tese."
      },
      {
        heading: "2. Coesão (As Pontes do Texto)",
        body: "Sempre que um pronome ('ele, isso, o qual') ou conectivo ('nesse sentido, porém') aparecer grifado, volte uma frase antes e pergunte: 'Isso substitui ou liga o quê?'. Na dúvida, leia trocando o pronome pelo termo anterior."
      },
      {
        heading: "3. Pressupostos, Subentendidos e Figuras",
        body: "Pressuposto é uma pista marcada por uma palavra ('João parou de fumar' → antes ele fumava). Subentendido é uma insinuação do contexto ('Está frio aqui' → feche a janela). Metáfora compara sem 'como'; ironia diz o oposto; eufemismo suaviza."
      },
      {
        heading: "4. Pegadinha Legalle & Resumo",
        body: "A banca costuma colocar alternativas verdadeiras no mundo real, mas que NÃO estão no texto (extrapolação). Responda sempre pelo que está escrito no texto-base."
      }
    ]
  },
  {
    id: "pt_02_lexico_ortografia",
    area: "Português",
    title: "Léxico, Parônimos, Ortografia, Hífen e Fonemas",
    subtitle: "Vocabulário em contexto e Novo Acordo sem decoreba",
    filter: { skillTags: ["lexico_paronimos", "ortografia_acentuacao"], fallbackModule: "Português B" },
    cards: [
      {
        heading: "1. Parônimos e Homônimos que mais caem",
        body: "Ratificar = confirmar; Retificar = corrigir. Iminente = prestes a acontecer; Eminente = ilustre. Censo = pesquisa; Senso = juízo. Discriminar = diferenciar/excluir; Descriminar = inocentar de crime. Sessão = reunião; Seção = parte; Cessão = ceder."
      },
      {
        heading: "2. Acentuação (Novo Acordo)",
        body: "TODAS as proparoxítonas têm acento (sociólogo, público, técnico). Perderam o acento: ditongos abertos em paroxítonas (ideia, assembleia, heroico), hiatos 'oo/ee' (voo, enjoo, leem) e acentos diferenciais (para, pelo, polo)."
      },
      {
        heading: "3. Regra Prática do Hífen",
        body: "Letras iguais SEPARAM com hífen (micro-ondas, anti-inflamatório). Letras diferentes JUNTAM (autoescola, infraestrutura). Vogal + R ou S DOBRA a letra (antirracista, antissocial, ultrassom)."
      },
      {
        heading: "4. Letras vs. Fonemas",
        body: "Letra é o que você vê; fonema é o som que você ouve. 'H' inicial não tem som (homem: 5 letras, 3 fonemas porque 'em' é dígrafo nasal). 'X' com som de 'ks' vale 2 sons (táxi: 4 letras, 5 fonemas)."
      }
    ]
  },
  {
    id: "pt_03_pronomes_vozes",
    area: "Português",
    title: "Pronomes (Eu/Mim, Colocação) e Vozes Verbais",
    subtitle: "Conversão Ativa ↔ Passiva e uso correto de pronomes",
    filter: { skillTags: ["pronomes_classes", "vozes_verbais"], fallbackModule: "Português C1" },
    cards: [
      {
        heading: "1. Eu vs. Mim & Advérbios",
        body: "Antes de verbo no infinitivo, use EU ('para eu ler', quem lê é eu). Depois de preposição sem verbo, use MIM ('entre mim e você'). Advérbios modificando verbo/adjetivo nunca vão para o plural ('meio confusa', 'falaram muito')."
      },
      {
        heading: "2. Colocação Pronominal (Sem Mistério)",
        body: "Regra de ouro: NUNCA comece frase com pronome oblíquo ('Me dê', 'Se trata'). Palavras negativas ('não, ninguém, nunca') e 'que' atraem o pronome para antes do verbo ('Ninguém se opôs')."
      },
      {
        heading: "3. Voz Ativa ↔ Passiva Analítica",
        body: "Na conversão, o tempo do verbo NUNCA muda. 'Aprovou a lei' (passado) → 'A lei foi aprovada' (passado). 'Aplicará as diretrizes' (futuro) → 'Serão aplicadas'."
      },
      {
        heading: "4. Passiva Sintética (Verbo + SE)",
        body: "'Analisam-se os fatos sociais' = 'Os fatos sociais são analisados' (verbo concorda no plural). Mas se houver preposição depois do 'se' ('Trata-se de...', 'Precisa-se de...'), o verbo fica SEMPRE no singular."
      }
    ]
  },
  {
    id: "pt_04_concordancia",
    area: "Português",
    title: "Concordância Verbal e Nominal",
    subtitle: "Como achar o sujeito real e não errar Haver/Fazer",
    filter: { skillTags: ["concordancia"], fallbackModule: "Português C1" },
    cards: [
      {
        heading: "1. Ache o Sujeito Real",
        body: "Pergunte 'quem?' antes do verbo e ignore o que está entre vírgulas. 'Os empregados, apesar das mudanças, concorrem...' (quem concorre? Os empregados = plural). Se o sujeito vier depois do verbo ('Restam vinte questões'), concorda igual."
      },
      {
        heading: "2. Haver vs. Existir vs. Fazer",
        body: "HAVER no sentido de existir é impessoal: fica SEMPRE no singular ('Há vagas', 'Deve haver soluções'). EXISTIR concorda normalmente ('Existem vagas'). FAZER indicando tempo decorrido fica SEMPRE no singular ('Faz dez anos')."
      },
      {
        heading: "3. Expressões Partitivas e Porcentagem",
        body: "Com 'a maioria de + plural' ('A maioria dos alunos'), o verbo aceita singular ou plural. Com porcentagem + substantivo ('25% da receita'), pode concordar com o número ou com o substantivo."
      },
      {
        heading: "4. Concordância Nominal (Anexo, Proibido, Mesmo)",
        body: "'Anexo' e 'mesmo' concordam com o nome ('As cópias seguem anexas'; 'Elas mesmas'). 'É proibido entrada' (sem artigo = masculino) × 'É proibida a entrada' (com artigo = feminino). 'Menas' não existe: use sempre 'menos'."
      }
    ]
  },
  {
    id: "pt_05_regencia_crase",
    area: "Português",
    title: "Regência e o Teste Infalível da Crase",
    subtitle: "Acerte 100% das questões de crase sem decorar regras",
    filter: { skillTags: ["crase", "regencia"], fallbackModule: "Português C2" },
    cards: [
      {
        heading: "1. O Teste Infalível da Crase",
        body: "Troque a palavra feminina por uma masculina. Se virar 'AO', tem crase ('à'). 'Dedica-se à formação' → 'Dedica-se ao ensino' (tem crase!). 'Entreguei a ela' → 'Entreguei a ele' (não virou ao = sem crase)."
      },
      {
        heading: "2. Onde a Crase é PROIBIDA",
        body: "Nunca use crase antes de: verbo ('a partir, a fazer'), palavra masculina ('a prazo, a lápis'), pronome ('a ela, a todas'), palavras repetidas ('face a face, dia a dia') e 'a' no singular antes de plural ('alusão a obras')."
      },
      {
        heading: "3. Onde a Crase é OPCIONAL e Cidades",
        body: "Opcional antes de: nome próprio feminino ('à Maria'), pronome possessivo feminino ('à minha mãe') e após 'até' ('até à escola'). Para cidades: 'Volto DA França → vou À França; Volto DE Porto Alegre → vou A Porto Alegre'."
      },
      {
        heading: "4. Regência dos Verbos Campeões",
        body: "Assistir (ver) pede 'a' ('assisti ao filme'). Obedecer pede 'a' ('obedeça às normas'). Preferir pede 'a' (nunca 'do que'). Aspirar (desejar) pede 'a'. Esquecer sem pronome não tem 'de' ('esqueci o livro'); com pronome tem 'de' ('esqueci-me do livro')."
      }
    ]
  },
  {
    id: "pt_06_virgula_conjuncoes",
    area: "Português",
    title: "Vírgula, Conjunções e Pronomes Relativos",
    subtitle: "Pontuação por sentido, conectivos e uso de Onde/Cujo",
    filter: { skillTags: ["virgula_pontuacao", "conjuncoes", "pronomes_relativos"], fallbackModule: "Português C2" },
    cards: [
      {
        heading: "1. A Proibição Absoluta da Vírgula",
        body: "NUNCA separe o sujeito do verbo com uma única vírgula ('Os alunos, estudaram muito' = ERRADO). Use vírgula para listas, explicações no meio da frase, termos deslocados para o início e antes de 'mas, porém, pois'."
      },
      {
        heading: "2. Vírgula Muda o Sentido",
        body: "'Os alunos, que estudaram, passaram' (com vírgulas = TODOS estudaram e passaram). 'Os alunos que estudaram passaram' (sem vírgulas = APENAS os que estudaram passaram)."
      },
      {
        heading: "3. Sentido das Conjunções",
        body: "Oposição: mas, porém, contudo, todavia, entretanto, embora, não obstante. Conclusão: portanto, logo, assim. Causa: porque, visto que, já que. Condição: se, caso. Finalidade: para que, a fim de que. Proporção: à medida que."
      },
      {
        heading: "4. Onde e Cujo",
        body: "'Onde' só serve para lugar físico ('a escola onde trabalho'). Para lei, época ou conceito, use 'em que / no qual'. 'Cujo/cuja' indica posse, concorda com o que vem depois e NUNCA leva artigo ('cuja obra', nunca 'cuja a obra')."
      }
    ]
  },

  // ================= LEGISLAÇÃO (4 AULAS) =================
  {
    id: "leg_01_liberato",
    area: "Legislação",
    title: "Fundação Liberato: Lei RS 14.498/2014 e Estatuto",
    subtitle: "Regime CLT, promoções, capacitação e órgãos da Fundação",
    filter: { skillTags: ["leg_liberato"], fallbackModule: "Legislação" },
    cards: [
      {
        heading: "1. Lei RS 14.498/2014 — Regime e Quadros",
        body: "Empregados da Fundação Liberato são regidos pela CLT, ingressando por concurso público em 2 quadros: Empregos Permanentes e Empregos/Funções em Comissão. Professor = Analista Educacional (Padrão IV), jornada padrão de 40h semanais."
      },
      {
        heading: "2. Promoções e Capacitação",
        body: "Promoções anuais em NOVEMBRO, alternando antiguidade (15%) e merecimento (15%) = 30% do quantitativo, com interstício mínimo de 730 dias. Adicional de Capacitação para Analistas: Especialização (≥360h) 10%, Mestrado 17%, Doutorado 27% (não cumulativos)."
      },
      {
        heading: "3. Estatuto (Dec. 18.446/1967 e Dec. 52.101/2014)",
        body: "Entidade sem fins lucrativos, sede em Novo Hamburgo/RS, duração indeterminada. Promove EPT nos níveis básico, médio, técnico e superior + pesquisa. 3 órgãos: Conselho Técnico Deliberativo (CTD), Diretoria Executiva e Conselho de Curadores."
      },
      {
        heading: "4. Regras do CTD e Diretor Executivo",
        body: "Conselheiros do CTD não são remunerados e perdem o mandato com 3 ausências consecutivas injustificadas. O Diretor Executivo tem mandato de 3 anos (permitida 1 recondução) e participa do CTD como consultor, sem direito a voto."
      }
    ]
  },
  {
    id: "leg_02_clt",
    area: "Legislação",
    title: "CLT + Reforma Trabalhista (Lei 13.467/2017)",
    subtitle: "Jornada, banco de horas, intervalos e regras de férias",
    filter: { skillTags: ["leg_clt"], fallbackModule: "Legislação" },
    cards: [
      {
        heading: "1. Jornada e Horas Extras",
        body: "Regra geral: 8h diárias e 44h semanais. Limite de 2 horas extras/dia com adicional mínimo de 50%. Banco de horas: por acordo individual escrito, compensação em até 6 meses; por acordo/convenção coletiva, até 1 ano."
      },
      {
        heading: "2. Intervalos e Trabalho Noturno",
        body: "Interjornada (entre dois dias): mínimo 11h consecutivas + DSR de 24h (preferencialmente domingo). Intrajornada: jornada >6h = 1h a 2h; de 4h a 6h = 15 min. Noturno urbano: 22h às 5h, hora de 52min30s, adicional de 20%."
      },
      {
        heading: "3. Férias — Duração e Fracionamento",
        body: "Até 5 faltas injustificadas = 30 dias corridos (>32 faltas = perde as férias). Com concordância do empregado, pode fracionar em até 3 períodos: um deles ≥ 14 dias corridos e os demais ≥ 5 dias corridos cada."
      },
      {
        heading: "4. Proibições e Abono de Férias",
        body: "É VEDADO iniciar férias nos 2 dias que antecedem feriado ou DSR. Férias concedidas após o período concessivo (12 meses) são pagas em dobro. Abono pecuniário (vender 1/3) deve ser pedido até 15 dias antes do fim do período aquisitivo."
      }
    ]
  },
  {
    id: "leg_03_educacao",
    area: "Legislação",
    title: "LDB (2023/2024), PNEPT 2025, BNCC e ECA",
    subtitle: "Leis educacionais atualizadas e proteção infantojuvenil",
    filter: { skillTags: ["leg_educacao"], fallbackModule: "Legislação" },
    cards: [
      {
        heading: "1. LDB (9.394/1996) + Atualizações 2023/2024",
        body: "Educação básica = Infantil + Fundamental + Médio. Mínimo 800h e 200 dias letivos; frequência mínima 75%. EJA: 15 anos (Fund.) e 18 anos (Médio). Lei 14.533/2023 (PNED: letramento digital). Lei 14.811/2024 (Segurança Escolar: combate a bullying/cyberbullying)."
      },
      {
        heading: "2. Decreto Federal nº 12.603/2025 (PNEPT)",
        body: "Institui a Política Nacional de Educação Profissional e Tecnológica (regulamentando a Lei 14.645/2023), articulada ao PNE, visando expansão, equidade e formação integral. Também cria o SINAEPT para avaliar a qualidade da EPT."
      },
      {
        heading: "3. BNCC (Ensino Médio e EPT)",
        body: "Documento NORMATIVO (não é currículo pronto) com 10 Competências Gerais. Sociologia integra a área de Ciências Humanas e Sociais Aplicadas. Na EPT, articula Formação Geral Básica com Formação Técnica e Profissional."
      },
      {
        heading: "4. ECA (Lei 8.069/1990)",
        body: "Criança = até 12 anos incompletos; Adolescente = 12 a 18 anos. Trabalho proibido <16 anos, salvo aprendiz ≥14. Art. 56: comunicar ao Conselho Tutelar maus-tratos, faltas reiteradas/evasão e repetência elevada. Art. 53: direito de contestar critérios avaliativos."
      }
    ]
  },
  {
    id: "leg_04_direitos_cf",
    area: "Legislação",
    title: "CF/88, Igualdade Racial, Maria da Penha, LBI e LGPD",
    subtitle: "Princípios constitucionais e leis de direitos e proteção",
    filter: { skillTags: ["leg_direitos_cf"], fallbackModule: "Legislação" },
    cards: [
      {
        heading: "1. Constituição Federal (Art. 37 e Arts. 205–214)",
        body: "Princípios LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência). Concurso válido até 2 anos (+2). Pode acumular 2 cargos de professor. Educação obrigatória 4–17 anos. Aplicação mínima: União 18%; Estados/Municípios 25%. PNE decenal."
      },
      {
        heading: "2. Igualdade Racial (Lei 12.288/10 e Lei RS 13.694/11)",
        body: "População negra = pretos + pardos (IBGE) / autodeclaração. Obrigatório estudo da história da África e cultura negra. No RS (Lei 13.694/2011): combate à intolerância religiosa, capoeira nas escolas, Hip-Hop, quesito raça nos registros e vigência em 120 dias."
      },
      {
        heading: "3. Lei Maria da Penha (11.340/2006)",
        body: "5 formas de violência: física, psicológica, sexual, patrimonial e moral. Aplica-se INDEPENDENTE de coabitação ou orientação sexual. É VEDADA pena de cesta básica ou multa isolada. Garante vínculo trabalhista por até 6 meses."
      },
      {
        heading: "4. LBI (13.146/2015) e LGPD (13.709/2018)",
        body: "LBI: avaliação biopsicossocial, desenho universal, vedada cobrança de taxa extra em escolas privadas. LGPD: dados sensíveis (raça, religião, saúde, opinião); controlador (decide), operador (executa), encarregado/DPO (comunica com titulares e ANPD)."
      }
    ]
  },

  // ================= ESPECÍFICAS: DIDÁTICA + SOCIOLOGIA (8 AULAS) =================
  {
    id: "esp_01_didatica_ab",
    area: "Específicas",
    title: "Didática (a–b): História, Currículo, Metodologias e Avaliação",
    subtitle: "Da Educação Bancária às Metodologias Ativas e Avaliação Mediadora",
    filter: { modules: ["Didática"], topicKeywords: ["Tópico `a`", "Tópico `b`"], fallbackModule: "Didática" },
    cards: [
      {
        heading: "1. Pensadores e História da Educação",
        body: "Paulo Freire critica a 'educação bancária' e propõe a libertadora/problematizadora. Manifesto de 1932: escola pública, gratuita e laica. Saviani (Histórico-Crítica) valoriza o saber sistematizado. Kuenzer/Frigotto criticam a dualidade estrutural na EPT."
      },
      {
        heading: "2. Planejamento e Currículo",
        body: "PPP = identidade da escola. Currículo formal (prescrito), real (em ação) e oculto (valores implícitos). Na EPT, o currículo integrado articula ciência, tecnologia, cultura e trabalho."
      },
      {
        heading: "3. Metodologias Ativas",
        body: "Sala de aula invertida (teoria antes, debate em sala), PBL (Aprendizagem Baseada em Problemas), ABP (Projetos), Peer Instruction (debate entre pares), Rotação por Estações e Gamificação."
      },
      {
        heading: "4. Avaliação (Luckesi e Hoffmann)",
        body: "Diagnóstica (mapeia no início), Formativa/Mediadora (acompanha continuamente para melhorar o ensino) e Somativa (verifica resultados ao final). Rubricas tornam os critérios transparentes."
      }
    ]
  },
  {
    id: "esp_02_didatica_c",
    area: "Específicas",
    title: "Didática (c): Aprendizagem, Cognição e Interdisciplinaridade",
    subtitle: "Piaget, Vygotsky, Wallon, Ausubel, Gardner e Lúdico",
    filter: { modules: ["Didática"], topicKeywords: ["Tópico `c`"], fallbackModule: "Didática" },
    cards: [
      {
        heading: "1. Piaget e Vygotsky",
        body: "Piaget: assimilação + acomodação → equilibração; estágio operatório formal (adolescência) traz pensamento abstrato. Vygotsky: aprendizagem social pela linguagem e Zona de Desenvolvimento Proximal (ZDP: distância entre fazer sozinho e com ajuda)."
      },
      {
        heading: "2. Wallon, Ausubel e Gardner",
        body: "Wallon: afetividade e cognição são inseparáveis. Ausubel: aprendizagem significativa ancora o novo em ideias prévias (subsunçores). Gardner: Inteligências Múltiplas (linguística, lógico-matemática, interpessoal, intrapessoal, etc.)."
      },
      {
        heading: "3. Multi, Inter e Transdisciplinaridade",
        body: "Multidisciplinaridade = justaposição sem diálogo. Interdisciplinaridade = troca mútua de conceitos/métodos entre disciplinas. Transdisciplinaridade = supera fronteiras disciplinares em torno de um tema complexo."
      },
      {
        heading: "4. O Lúdico no Ensino Médio/Técnico",
        body: "Jogos de papéis e júris simulados com objetivos claros desenvolvem argumentação, empatia e aplicação crítica de conceitos sociológicos."
      }
    ]
  },
  {
    id: "esp_03_soc_de1",
    area: "Específicas",
    title: "Sociologia (d–e1): Surgimento, Métodos e os 3 Clássicos",
    subtitle: "Comte, Métodos de Pesquisa, Durkheim, Weber e Marx",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `d`", "Tópico `e`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Surgimento e Métodos",
        body: "Nasce no século XIX com a Revolução Industrial e Francesa. Comte (Positivismo) propõe leis sociais. Métodos: quantitativo (estatística/survey) e qualitativo (observação participante/etnografia, entrevista semiestruturada, grupo focal)."
      },
      {
        heading: "2. Émile Durkheim",
        body: "Objeto: Fato Social (coercitivo, exterior e geral). Solidariedade mecânica (tradição/semelhança) vs. orgânica (interdependência/divisão do trabalho). Anomia = perda de força das normas."
      },
      {
        heading: "3. Max Weber",
        body: "Sociologia compreensiva: ação social dotada de sentido. Tipo ideal (ferramenta conceitual). 3 dominações legítimas: tradicional, carismática e racional-legal (burocracia). Desencantamento do mundo."
      },
      {
        heading: "4. Karl Marx",
        body: "Materialismo histórico-dialético: luta de classes como motor da história. Mais-valia (absoluta = jornada; relativa = tecnologia), alienação do trabalho e fetichismo da mercadoria."
      }
    ]
  },
  {
    id: "esp_04_soc_e2",
    area: "Específicas",
    title: "Sociologia (e2): Bourdieu, Escola de Frankfurt e Contemporâneos",
    subtitle: "Reprodução social, Indústria Cultural e Sociedade em Rede",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `e`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Pierre Bourdieu",
        body: "Capital cultural (herança familiar convertida em sucesso escolar), Habitus (disposições internalizadas de classe), Campo e Violência Simbólica (dominação sutil aceita como natural)."
      },
      {
        heading: "2. Escola de Frankfurt (Adorno, Horkheimer, Habermas)",
        body: "Indústria Cultural transforma arte/cultura em mercadoria padronizada para conformismo. Semiformação (Halbbildung) e crítica à razão instrumental. Habermas propõe a Ação Comunicativa e a Esfera Pública."
      },
      {
        heading: "3. Modernidade Líquida e Sociedade em Rede",
        body: "Zygmunt Bauman: vínculos frágeis e sociedade de consumidores. Manuel Castells: sociedade em rede e fluxos digitais de informação como fonte de poder."
      },
      {
        heading: "4. Risco, Cansaço e Estruturação",
        body: "Ulrich Beck: sociedade de risco (perigos fabricados pela indústria). Byung-Chul Han: sociedade do desempenho e autoexploração (burnout). Giddens: dualidade entre agência e estrutura."
      }
    ]
  },
  {
    id: "esp_05_soc_f",
    area: "Específicas",
    title: "Sociologia (f): Antropologia, Cultura, Ideologia e Mídia",
    subtitle: "Relativismo cultural, hegemonia, espetáculo e algoritmos",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `f`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Conceito de Cultura e Relativismo",
        body: "Tylor: cultura é tudo que é aprendido e compartilhado (não é genética). Relativismo cultural (Franz Boas) opõe-se ao etnocentrismo, defendendo a alteridade. Clifford Geertz: cultura como 'teia de significados'."
      },
      {
        heading: "2. Ideologia, AIE e Hegemonia",
        body: "Para Marx, ideologia mascara desigualdades apresentando interesses de classe como universais. Althusser: escola, mídia e igreja como Aparelhos Ideológicos do Estado. Gramsci: hegemonia é direção cultural + consenso."
      },
      {
        heading: "3. Espetáculo e Consumo",
        body: "Guy Debord: Sociedade do Espetáculo (relações mediadas por imagens). Thorstein Veblen: consumo conspícuo (ostentação para exibir status)."
      },
      {
        heading: "4. Redes Sociais e Capitalismo de Vigilância",
        body: "Shoshana Zuboff: plataformas extraem dados comportamentais para prever e moldar condutas. Algoritmos criam bolhas informacionais, economia da atenção e pós-verdade."
      }
    ]
  },
  {
    id: "esp_06_soc_g",
    area: "Específicas",
    title: "Sociologia (g): Estrutura, Desigualdades, Movimentos e Violência",
    subtitle: "Estratificação, interseccionalidade, cidade, gênero e racismo",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `g`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Socialização e Estratificação",
        body: "Socialização primária (infância/família) e secundária (escola/trabalho). Sistemas: castas (fechado), estamentos e classes. Weber analisa em 3 eixos: classe (econômico), status (prestígio) e partido (poder). Índice de Gini mede desigualdade."
      },
      {
        heading: "2. Movimentos Sociais e Cidade",
        body: "Novos movimentos sociais articulam reconhecimento identitário e direitos. Charles Tilly: repertórios de ação coletiva. Henri Lefebvre: direito à cidade contra a gentrificação e a segregação socioespacial."
      },
      {
        heading: "3. Violência Estrutural, Gênero e Sexualidade",
        body: "Violência estrutural = privações sistemáticas produzidas pela própria organização desigual. Sexo (biológico) ≠ Gênero (construção social) ≠ Orientação sexual. Divisão sexual do trabalho sobrecarrega mulheres no cuidado."
      },
      {
        heading: "4. Racismo Estrutural e Interseccionalidade",
        body: "Racismo estrutural (Silvio Almeida) e institucional não são desvios individuais, mas parte da engrenagem social. Interseccionalidade (Kimberlé Crenshaw) analisa o cruzamento de raça, gênero e classe."
      }
    ]
  },
  {
    id: "esp_07_soc_hi",
    area: "Específicas",
    title: "Sociologia (h–i): Estado, Cidadania, Trabalho e Meio Ambiente",
    subtitle: "Contratualistas, Democracia, Taylor/Ford/Toyotismo e Justiça Climática",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `h`", "Tópico `i`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Estado, Contratualistas e Democracia",
        body: "Weber: Estado detém monopólio do uso legítimo da força. Hobbes (Estado forte), Locke (direitos naturais/liberalismo), Rousseau (vontade geral). Montesquieu: 3 poderes. Marshall: direitos civis → políticos → sociais (no Brasil, cidadania regulada)."
      },
      {
        heading: "2. Globalização e Direitos Humanos",
        body: "Globalização assimétrica facilita capitais e restringe migrantes/refugiados. DUDH (1948) pós-Segunda Guerra: Direitos Humanos são universais, indivisíveis e interdependentes."
      },
      {
        heading: "3. Taylorismo, Fordismo, Toyotismo e Uberização",
        body: "Taylorismo: tempos/movimentos e separação concepção-execução. Fordismo: esteira e consumo em massa. Toyotismo: produção enxuta (just in time) e trabalhador polivalente. Uberização: subordinação algorítmica sob discurso empreendedor."
      },
      {
        heading: "4. Meio Ambiente e Tecnologia",
        body: "Desenvolvimento sustentável equilibra social, ambiental e econômico. Obsolescência programada gera lixo; economia circular fecha ciclos. Racismo ambiental e justiça climática denunciam impacto desigual sobre vulneráveis."
      }
    ]
  },
  {
    id: "esp_08_soc_j",
    area: "Específicas",
    title: "Sociologia (j): Brasil, Sociologia da Educação e Ensino",
    subtitle: "Clássicos brasileiros, pensamento negro e ensino na EPT",
    filter: { modules: ["Sociologia"], topicKeywords: ["Tópico `j`"], fallbackModule: "Sociologia" },
    cards: [
      {
        heading: "1. Intérpretes do Brasil (Anos 1930–40)",
        body: "Gilberto Freyre (Casa-Grande & Senzala). Sérgio Buarque de Holanda (Raízes do Brasil: 'homem cordial' — afeto/patrimonialismo). Caio Prado Jr. (sentido da colonização agroexportadora). Raymundo Faoro (estamento burocrático)."
      },
      {
        heading: "2. Pensamento Crítico e Negro Brasileiro",
        body: "Florestan Fernandes desmonta o mito da democracia racial e analisa o capitalismo dependente. Guerreiro Ramos (redução sociológica). Abdias Nascimento (quilombismo/TEN). Lélia Gonzalez (amefricanidade, raça e gênero)."
      },
      {
        heading: "3. Sociologia da Educação e Cotas",
        body: "Durkheim (coesão) vs. Bourdieu (reprodução) vs. Efeito-escola (gestão faz diferença). Leis 10.639/03 e 11.645/08 (história afro-brasileira e indígena). Lei 12.711/12 (cotas)."
      },
      {
        heading: "4. Ensino de Sociologia na EPT (OCEM)",
        body: "Lei 11.684/2008 tornou obrigatória no Ensino Médio. Eixos metodológicos das OCEM: ESTRANHAMENTO e DESNATURALIZAÇÃO, articulando temas, conceitos e teorias para formar técnicos críticos."
      }
    ]
  }
];
