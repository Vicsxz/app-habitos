# Registro de decisões

Decisões que moldaram o projeto. O contexto geral vem primeiro, depois as decisões, da mais recente para a mais antiga.

## Contexto geral: propósito do projeto e papel da IA

**Por que este projeto existe:**

- Aperfeiçoar minhas habilidades de programação e lógica, como estudante de Análise e Desenvolvimento de Sistemas.
- Testar como é desenvolver em conjunto com uma IA (Claude).
- Ser um projeto de portfólio, e o primeiro de uma série de apps mobile.

**Como a IA participa:**

- O desenvolvimento é fortemente influenciado pelo Claude, que guia as etapas, explica os conceitos e propõe soluções.
- Eu leio, questiono e decido ativamente grande parte das coisas. As decisões deste arquivo mostram isso: várias saíram do que eu pedi ou contrariaram sugestões iniciais (descanso por hábito, arquivar em vez de excluir, abandonar o Kanban).
- Registro isso de forma transparente porque faz parte do experimento.

**Para quem o app é feito:**

- Para mim, no meu dia a dia. Por isso muitas decisões priorizam as minhas necessidades, e não as de um público geral.
- Exemplos: foco em constância sem cobrança, descanso configurável por hábito, dados só no celular (sem conta nem servidor) e testes no meu aparelho Android.

**Consequências:**

- Algumas escolhas podem não servir a todo mundo, e tudo bem: o objetivo é um app que eu realmente use.
- Usar o app no dia a dia gera feedback real para melhorar o projeto.

## 2026-12-11: identidade visual, ícone e tela de carregamento

**Decisão:** o logo é uma lua crescente minimalista, o ícone usa a lua clara sobre fundo escuro, e a splash segue o tema do celular. O nome do app no celular passou a ser "Hábitos", e o app segura a splash até o banco carregar.

**Por quê:**

- A lua já é o símbolo dos dias de descanso no app, e a proposta do projeto é constância sem culpa.
- Entre três propostas (lua sobre azul, lua com ponto e lua no escuro), escolhi a lua no escuro.
- A splash segue o tema para não haver clarão branco ao abrir no modo escuro. Antes o app mostrava o texto "Preparando o banco..." depois da splash. Agora a splash nativa fica na tela até o carregamento terminar, e esse texto saiu.
- O ícone adaptativo tem só a lua pequena e centralizada, porque o Android recorta o ícone em formatos diferentes de aparelho para aparelho.
- Os PNGs são gerados a partir de SVGs por um script, para que a mudança de cor ou tamanho seja refeita em um comando e o processo seja reaproveitado nos próximos apps da série.
- O nome do app mudou de `app-habitos` para "Hábitos" porque é o texto que o celular mostra embaixo do ícone. O `slug` continua o mesmo, pois liga o projeto ao EAS.

**Como testar:** a splash e o ícone novos só aparecem num build nativo novo, e o `expo-dev-client` mexe na splash do development build. Por isso testei num build `preview` do EAS, que é um app independente, sem o Metro. Ele foi instalado por cima do development build, porque os dois têm o mesmo id (`com.apphabitos.app`).

**Consequência:** o celular passou a ter o preview, sem recarga ao vivo. Para voltar a programar com recarga ao vivo, é preciso reinstalar o development build ou criar um perfil com id separado.

## 2026-12-10: lembrete diário com notificações locais agendadas

**Decisão:** o lembrete é uma notificação local por dia, agendada por data (e não um alarme que se repete), numa janela de 30 dias. A janela é refeita toda vez que o app abre e quando volta do segundo plano.

**Por quê:**

- Um alarme repetido não consegue pular os dias em que todos os hábitos ativos estão de descanso. Agendando dia a dia, o app só avisa nos dias em que algum hábito não descansa.
- Uma janela de 30 dias evita agendar notificações sem fim, e renovar ao abrir o app a mantém sempre cheia para quem usa o app.
- Há dois textos, sem cobrança, que alternam. A escolha usa a data do calendário (e não um contador), então reagendar não muda o texto de um dia.
- A permissão só é pedida quando eu ligo o lembrete em Ajustes. A renovação automática nunca abre o diálogo: se a permissão foi retirada, ela simplesmente não agenda.
- Os agendamentos entram numa fila, uma tarefa por vez, para que "cancelar e agendar" vindos de Ajustes e da renovação não se misturem.

**Development build:** o Expo Go não conseguiu criar o canal de notificações do Android (erro na criação do canal), então passei para um development build gerado na nuvem do EAS (id `com.apphabitos.app`). Ele tem o próprio banco, separado do Expo Go.

**Limitações conhecidas:**

- A janela só é refeita ao abrir o app ou mexer nos Ajustes. Criar o primeiro hábito ou mudar os dias de descanso só vale para os lembretes na próxima abertura do app.
- Se o app ficar mais de 30 dias sem abrir, os lembretes acabam.
- Se a permissão for retirada depois, o interruptor continua ligado, mas nada é agendado.
- A economia de bateria do Android pode atrasar notificações em alguns aparelhos. No meu celular, o lembrete chegou com o app totalmente fechado.

## 2026-12-08: cabeçalho minimalista e ajustes de fluidez

**Decisão:**

- Os títulos das telas ficam pequenos e centralizados, com o fundo da tela e sem sombra, em vez de títulos grandes ou fonte serifada. A referência que escolhi pedia um título discreto, então a fonte do app basta.
- O cabeçalho continua sendo o do React Navigation, só estilizado pelo tema. Assim o botão e o gesto de voltar do Android seguem funcionando.
- O anel do mês passa a fechar na hora. A espera de 700 ms para ele esvaziar com animação era código meu, não limitação do celular, e incomodava.
- O fundo da janela do Android é pintado com a cor do tema (`expo-system-ui`). Sem isso, o branco padrão aparecia por um instante atrás das telas que abrem por cima (Arquivados e formulário) e dava um clarão no modo escuro.

**Por quê:**

- Quem mede a fluidez sou eu, usando o app. O que não se vê a olho nu (por exemplo, os campos do formulário que enchem uma fração de segundo depois) não vale a complexidade de corrigir.

**Consequências:**

- O Expo Go roda em modo de desenvolvimento e é mais lento que o app final. A medida certa de desempenho só vem com o development build.

## 2026-12-08: reestilização com tema claro e escuro

**Decisão:**

- O app ganha tema Automático, Claro ou Escuro, escolhido em Ajustes e guardado no celular. O Automático segue o modo do celular.
- As cores ficam em tokens com nome de função (`card`, `texto`, `destaque`...) em `src/tema/tema.ts`, e as telas só leem de `useTema()`. Nenhuma tela escreve cor direto.
- Cards e barra de navegação ficam sem sombra, separados do fundo pelo tom e por uma borda fina. Isso mudou em relação ao guia de estilo inicial, que previa sombra suave.
- A barra de navegação flutua só com ícones, mas ocupa o espaço abaixo do conteúdo em vez de ficar por cima dele, para nenhuma tela precisar de espaço extra.
- A tela Hoje perde o cabeçalho e ganha um card de saudação e um de horário. O lápis de edição saiu dos hábitos: editar é segurar o card.
- A exclusão definitiva usa um modal próprio, que só libera o botão depois de digitar o nome do hábito. Como apaga o histórico e não tem volta, o atrito extra é de propósito.
- Os textos de legenda e dica foram trocados por ícones onde o ícone se explica sozinho, sempre com rótulo de acessibilidade.
- As imagens de referência serviram só de inspiração. O desenho é próprio.

**Por quê:**

- O app é para o meu uso diário, e o modo escuro faz diferença à noite.
- Com as cores centralizadas, trocar de tema não exige mexer em cada tela, e a base se reaproveita nos próximos apps da série.

**Consequências:**

- O `userInterfaceStyle` do `app.json` passou de `light` para `automatic`. Com `light`, o app ignorava o modo do celular e o Automático não funcionava.
- Ficam em aberto os títulos das telas, a fonte deles e o desempenho (por exemplo, o atraso ao fechar o anel do mês).

## 2026-12-06: dias em que o hábito esteve arquivado não contam no progresso

**Contexto:** ao restaurar um hábito arquivado, os dias em que ele ficou parado apareciam como dias sem marcação. Isso soava como cobrança, o oposto da ideia de constância sem culpa.

**Decisão:** guardar cada período de arquivamento numa tabela própria. Os dias dentro de um período não contam nem como feitos nem como possíveis, ficam em branco na tela Progresso e não podem ser marcados.

**Regras:**

- O período vai do dia em que o hábito foi arquivado até o dia anterior à restauração. O dia da restauração já conta como ativo.
- Um dia marcado conta como feito mesmo dentro de um período, por exemplo quando o hábito é marcado e arquivado no mesmo dia.

**Alternativas descartadas:**

- Guardar só a data de arquivamento: ela se perde ao restaurar, e o período não pode ser reconstruído.
- Apagar as marcações ao arquivar: contraria a decisão de nunca perder histórico por acidente.

**Consequências:**

- A migração 3 cria a tabela `periodos_arquivamento` e copia os hábitos que já estavam arquivados.
- Hábitos restaurados antes da migração não têm período registrado, então os dias antigos deles continuam contando. Isso afeta só dados de teste.
- Arquivar e restaurar no mesmo dia gera um período vazio, sem efeito no progresso.
- A exclusão definitiva também apaga os períodos do hábito.

## 2026-12-06: gráfico do mês como anel por hábito, desenhado com react-native-svg

**Contexto:** a história 8 pedia um gráfico da evolução, e o wireframe deixava o desenho para depois. Eu queria algo visual por hábito, mas sem poluir a tela Progresso.

**Decisão:** um anel de progresso do mês atual para cada hábito, que abre ao tocar no nome do hábito e se anima ao encher e esvaziar. É desenhado com `react-native-svg` (que já vem no Expo Go) e a API `Animated` do React Native, sem biblioteca de gráficos pronta.

**Alternativas descartadas:**

- Barras por semana, a primeira proposta: mostrariam a tendência geral, mas eu preferi acompanhar cada hábito.
- Uma biblioteca pronta de anel: pouco ganho para um desenho de poucas linhas, e mais uma dependência de terceiros para manter.

**Consequências:**

- O cálculo da constância foi reaproveitado: `calcularConstancia` ganhou o parâmetro opcional `quantidadeDeDias`, e a regra de cada dia (descanso, dias antes da criação, hoje em aberto) é a mesma da janela de 7 dias.
- Só o mês atual aparece. Navegar por meses anteriores pediria trocar a quantidade de dias por um intervalo de datas, e fica para depois, se fizer falta.
- A animação roda no JavaScript (`useNativeDriver: false`), porque propriedades de SVG não rodam na camada nativa.

## 2026-12-05: exclusão definitiva só a partir dos hábitos arquivados

**Contexto:** a decisão inicial foi arquivar em vez de excluir, para não perder histórico por acidente. Com a tela de arquivados pronta, surgiu a necessidade de limpar de vez hábitos criados por engano ou testes.

**Decisão:** permitir excluir um hábito para sempre, mas só a partir da tela de arquivados. O caminho tem duas etapas deliberadas: arquivar primeiro, excluir depois, com um aviso de que não há volta.

**Alternativa descartada:** botão de excluir direto no formulário de edição. Ficaria perto demais do uso diário e aumentaria o risco de apagar sem querer.

**Consequências:**

- A exclusão apaga o hábito, as marcações e as regras de descanso numa única transação: ou apaga tudo, ou nada.
- Restaurar um hábito não recria nada, só tira a data de arquivamento. Todo o histórico continua valendo.
- Por enquanto o aviso é um `Alert` simples. Na reestilização ele vira um modal chamativo, possivelmente exigindo digitar o nome do hábito.
- Ponto em aberto: depois de restaurar, os dias em que o hábito ficou arquivado aparecem na tela Progresso como dias sem marcação. Falta decidir se isso deve ser tratado.

## 2026-12-05: lembrete diário adiado até existir um development build

**Contexto:** o lembrete diário foi implementado até a etapa de teste no Expo Go (58.0.6, Android 11). A permissão ficou concedida e as notificações foram agendadas, mas nenhuma apareceu. A criação e a leitura de canais de notificação falham com `NullPointerException` no código nativo (`ExpoNotificationChannelManager`). A causa exata não foi confirmada: não há relato documentado desse erro para o SDK 58, e o código da minha parte (JavaScript) chega correto ao módulo nativo.

**Decisão:** adiar o lembrete até existir um _development build_ (um app Android próprio, com o código nativo do projeto). Antes disso, o app prioriza as funções essenciais e, depois delas, uma etapa de reestilização visual.

**Alternativas descartadas:**

- Trocar de biblioteca de notificações: toda alternativa depende de código nativo, e o Expo Go só traz o que já vem embutido nele.
- Fazer o development build agora: é um passo grande (conta na Expo e build na nuvem, ou Android SDK local) e as funções essenciais ainda estavam pendentes.

**Já decidido para quando o lembrete voltar:**

- Dois textos alternados, sem citar nomes de hábitos.
- Desligado por padrão, com liga/desliga nos Ajustes.
- Seletor de horário nativo, com 20:00 como sugestão inicial.
- Janela de 30 dias de notificações agendadas, renovada a cada abertura do app, para pular dias sem hábitos ativos.

**Consequências:**

- O código-base (`src/notificacoes/`) fica pronto no repositório, mas desligado do app.
- O app precisa do development build também para o uso diário, já que o Expo Go depende do computador ligado.
- A ordem do que vem a seguir fica: funções essenciais, reestilização visual, development build e lembrete.

## 2026-12-04: marcar dias anteriores tocando no dia, na tela Progresso

**Contexto:** só era possível marcar o dia de hoje. Um dia esquecido ficava "em aberto" para sempre, o que pesa contra a ideia de constância sem cobrança.

**Decisão:** permitir marcar ou desmarcar qualquer dia da janela de 7 dias tocando nele na tela Progresso. A tela Hoje continua só com o dia atual.

**Alternativa descartada:** navegar por dias na tela Hoje, com setas no cabeçalho. Mostraria a lista inteira de um dia passado, mas complicaria a tela principal e exigiria recalcular o descanso por dia. Pode virar um item futuro se fizer falta.

**Consequências:**

- Pouco código novo: os repositories já aceitavam qualquer data.
- Dias antes da criação do hábito ficam bloqueados.
- Um dia de descanso marcado conta como feito, e o total possível sobe.
- Só os últimos 7 dias podem ser corrigidos, por enquanto.

## 2026-12-01: sem Kanban, foco em documentação e commits

**Contexto:** o projeto é pequeno e desenvolvido por uma pessoa só. O quadro Kanban do GitHub Projects exigia manter cartões e status, o que atrapalhava o ritmo de desenvolvimento.

**Decisão:** não usar Kanban. O acompanhamento fica na documentação em `docs/`, em commits pequenos no padrão convencional e em branches curtas por tarefa.

**Ordem das tarefas:** guardada em `docs/roadmap.md`, com checklist. Cada tarefa concluída é marcada no mesmo commit do merge, e a seção "Status" do README continua mostrando o que o app já faz.

**Consequências:**

- Menos tempo gasto com gestão e mais com código.
- O histórico do Git e os documentos passam a ser a fonte da verdade sobre o andamento.
- Se o projeto crescer ou ganhar mais pessoas, vale reavaliar.
