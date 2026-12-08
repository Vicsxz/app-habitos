# Roadmap

Ordem de execução. Cada item vira uma branch curta e commits pequenos.

## Planejamento (concluído)

- [x] Git e GitHub
- [x] Bibliotecas, ESLint, Prettier e estrutura de pastas
- [x] Histórias de usuário
- [x] Wireframes
- [x] Modelagem de dados e tipos TypeScript

## MVP

- [x] Banco de dados: conexão e criação das tabelas (`feat/banco-de-dados`)
- [x] Repository de hábitos: criar, listar ativos, editar e arquivar (`feat/repositorio-habitos`)
- [x] Repository de descanso e registros (`feat/repositorio-registros`)
- [x] Navegação com React Navigation (`feat/navegacao`)
- [x] Formulário de hábito: criar (`feat/formulario-habito`)
- [x] Formulário de hábito: editar e arquivar (`feat/editar-habito`)
- [x] Tela Hoje (`feat/tela-hoje`)
- [x] Tela Ajustes e saudação (`feat/ajustes-saudacao`)

## Extras

- [x] Tela Progresso: dias ativos na semana (`feat/progresso`)
- [x] Marcar ou desmarcar dias anteriores na tela Progresso (`feat/marcar-dia-anterior`)
- [x] Hábitos arquivados: ver, restaurar e excluir definitivamente (`feat/arquivados`)
- [x] Gráfico de progresso: anel do mês por hábito, ao tocar no hábito (`feat/grafico`)
- [x] Dias em que o hábito esteve arquivado não contam no progresso (`feat/dias-arquivados`)

## Acabamento

- [x] Reestilização visual: guia de estilo, tema claro e escuro, barra flutuante e todas as telas no tema (`feat/tema`, `feat/barra-flutuante`, `feat/tema-tela-*`)
- [ ] Títulos das telas: cabeçalhos e fonte dos títulos (`feat/titulos-das-telas`)
- [ ] Desempenho: fechar o anel sem atraso e recarregar menos (`perf/fluidez`)

## Adiado

- [ ] Development build: app Android próprio, também necessário para o uso diário
- [ ] Lembrete diário: notificação local com liga/desliga e horário em Ajustes (`feat/lembrete-diario`). Bloqueado pelo Expo Go, veja `docs/decisoes.md` (2026-12-05)
- [ ] README final com prints ou GIF (`docs/readme-final`), depois do development build
