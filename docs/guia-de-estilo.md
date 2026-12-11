# Guia de estilo

Direção visual do app. Começou como anotação antes da reestilização e agora registra o que foi aplicado.

## Princípios

- **Cores:** branco e azul, com modo claro e escuro. Em Ajustes dá para escolher Automático (segue o celular), Claro ou Escuro.
- **Menos texto, mais ícones:** botões de ação circulares com ícone. Todo botão só de ícone mantém o rótulo de acessibilidade, e o texto fica onde o ícone for ambíguo.
- **Cards grandes e bem separados:** cantos de 24 de raio e espaço generoso entre eles.
- **Sem sombras:** cards e barra se separam do fundo pelo tom e por uma borda fina de 1 px.

## Cores

Ficam em `src/tema/tema.ts`. As telas nunca escrevem cor direto: leem de `useTema()`, e o app inteiro troca de modo de uma vez.

| Função                  | Claro     | Escuro    |
| ----------------------- | --------- | --------- |
| Fundo                   | `#F4F6F9` | `#12171D` |
| Card                    | `#FFFFFF` | `#1C232B` |
| Barra de navegação      | `#FFFFFF` | `#242D37` |
| Texto                   | `#1F2933` | `#E8ECF0` |
| Texto secundário        | `#52606D` | `#B4BEC9` |
| Texto suave             | `#7B8794` | `#8795A3` |
| Borda                   | `#E4E7EB` | `#2E3945` |
| Destaque (botões, anel) | `#4F7CAC` | `#4F7CAC` |
| Destaque em texto/ícone | `#4F7CAC` | `#8DB1D9` |
| Destaque suave          | `#E3ECF5` | `#1E2E40` |
| Perigo (excluir)        | `#C0392B` | `#E57373` |

O azul exato `#4F7CAC` fica nos botões, no anel de progresso, no botão `+` e no card de saudação. Texto e ícones azuis usam o "destaque em texto/ícone": no escuro ele é mais claro, porque o azul exato teria pouco contraste sobre o fundo escuro.

## Componentes e telas

- **Barra de navegação:** pílula flutuante, só com ícones. A aba ativa tem o ícone preenchido e um fundo azul suave. Ela ocupa o espaço abaixo do conteúdo (não fica por cima dele), e o fundo acompanha o tema.
- **Hoje:** sem cabeçalho. No topo, um card azul com a data, a saudação e o nome, e um card com a hora em 24 h, que atualiza a cada minuto. Os hábitos são cards grandes com um círculo de check à direita: tocar marca, segurar edita. O botão `+` é circular.
- **Progresso:** um card por hábito. Os dias são ícones (círculo com check, círculo vazio, círculo azul para hoje e lua para descanso), e tocar no nome abre o anel do mês.
- **Arquivados:** botões circulares de restaurar (azul suave) e de excluir (vermelho suave). A exclusão definitiva abre um modal próprio, centralizado, que sobe com o teclado e só libera o botão depois de digitar o nome do hábito.
- **Formulário e Ajustes:** cards com ícone nos rótulos e botões em formato de pílula. Em Ajustes há também o cartão do lembrete diário: um interruptor e, quando ligado, o horário escolhido no relógio do Android.
- **Cabeçalhos:** minimalistas, com título pequeno e centralizado, seta de voltar em cor neutra, sem sombra e com o mesmo fundo da tela. A tela Hoje não tem cabeçalho.

## Identidade visual

- **Logo:** uma lua crescente, o mesmo símbolo dos dias de descanso. Combina com a ideia do app: constância sem culpa.
- **Ícone:** lua `#8DB1D9` sobre o fundo escuro `#12171D`. O nome embaixo do ícone no celular é "Hábitos".
- **Ícone adaptativo do Android:** só a lua, com fundo `#12171D`. Ela fica pequena e centralizada, na zona segura, porque o sistema recorta o ícone (em círculo, por exemplo). O mesmo desenho serve de ícone temático do Android 13+.
- **Tela de carregamento (splash):** segue o tema do celular. No claro, fundo `#F4F6F9` com a lua `#4F7CAC`. No escuro, fundo `#12171D` com a lua `#8DB1D9`. O app segura a splash até o banco e o tema carregarem, então não aparece tela intermediária.
- **Arquivos:** os desenhos-fonte são os SVGs em `assets/logo/`. Os PNGs de `assets/` são gerados por `scripts/gerar-icones.sh`, que precisa do `rsvg-convert` (`sudo apt install librsvg2-bin`). Para mudar cor ou tamanho da lua, edita-se o SVG e roda-se o script.

## No código

- Cada tela e componente monta os estilos com `criarEstilos(cores)` dentro de um `useMemo`, recalculado só quando o tema muda.
- Raios e espaçamentos vêm de `RAIOS` e `ESPACOS`, em `src/tema/tema.ts`.

## Em aberto

- Uma cor de sucesso (verde) no tema. Hoje o "Salvo." em Ajustes usa o azul.
- Conteúdo passando por baixo da barra flutuante, como refinamento opcional.
