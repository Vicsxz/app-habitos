# Hábitos

Aplicativo Android para acompanhar hábitos diários, com foco em constância sem cobrança. Funciona totalmente offline: os dados ficam só no celular, sem conta e sem servidor.

![Demonstração do app](docs/imagens/demo.gif)

## Sobre o projeto

Projeto de portfólio feito durante o curso de Análise e Desenvolvimento de Sistemas, e o primeiro de uma série de apps mobile. Ele nasceu para o meu uso diário, e por isso a ideia central é incentivar a constância sem culpa: cada hábito tem seus próprios dias de descanso, e um dia de descanso não quebra a sequência.

O desenvolvimento foi feito em conjunto com o Claude, da Anthropic, que guiou as etapas e explicou os conceitos. As decisões que tomei, e as que contrariaram as sugestões iniciais, estão registradas em [`docs/decisoes.md`](docs/decisoes.md).

## Funcionalidades

- Cadastro, edição e arquivamento de hábitos (a exclusão definitiva só existe na tela de arquivados e pede para digitar o nome do hábito)
- Marcação diária na tela Hoje, com saudação personalizada e hora atual
- Dias de descanso por hábito, com histórico de mudanças
- Progresso por hábito: dias da semana, constância e anel de progresso do mês
- Marcar ou desmarcar dias anteriores
- Lembrete diário por notificação local, que pula os dias em que todos os hábitos estão de descanso
- Tema claro, escuro ou automático (segue o celular)
- Ícone e tela de carregamento próprios

## Tecnologias

- React Native, Expo (SDK 58) e TypeScript
- React Navigation (abas e pilha de telas)
- expo-sqlite, com migrações versionadas, para os hábitos e registros
- AsyncStorage para configurações simples (nome, tema, lembrete)
- expo-notifications para o lembrete diário
- date-fns para as contas com datas
- ESLint e Prettier
- EAS Build para gerar o app Android

## Como rodar

Pré-requisitos: Node.js (LTS) e um celular Android com depuração USB, ou o app Expo Go.

    git clone https://github.com/Vicsxz/app-habitos.git
    cd app-habitos
    npm install

Para ver o app rápido, sem o lembrete diário, use o Expo Go:

    npx expo start

O lembrete diário precisa de um build próprio, porque o Expo Go não consegue criar o canal de notificações do Android. Com uma conta no [Expo](https://expo.dev), gere o app na nuvem:

    npx eas-cli build --profile preview --platform android

Ao terminar, o EAS mostra o link do `.apk` para instalar no celular. Esse app funciona sozinho, sem o computador. Para programar com recarga ao vivo, use o perfil `development` no lugar de `preview` e depois rode:

    adb reverse tcp:8081 tcp:8081
    npx expo start --dev-client --localhost

## Estrutura do projeto

O app é organizado em camadas, e a camada de dados fica isolada em repositories, para ser reaproveitada nos próximos apps da série.

    src/
      components/    peças reutilizáveis da interface
      database/      conexão com o SQLite e migrações
      hooks/         lógica das telas (carregar dados, lembrete, tema)
      navigation/    abas, pilha de telas e barra flutuante
      notificacoes/  planejamento e agendamento dos lembretes
      repositories/  único lugar que fala com o banco e o AsyncStorage
      screens/       as telas
      tema/          cores, espaçamentos e modo claro ou escuro
      types/         tipos TypeScript
      utils/         funções auxiliares de datas e constância

## Documentação

Tudo o que foi planejado e decidido está em [`docs/`](docs/):

- [Histórias de usuário](docs/historias-de-usuario.md)
- [Wireframes](docs/wireframes.md)
- [Modelagem de dados](docs/modelagem-de-dados.md)
- [Guia de estilo](docs/guia-de-estilo.md)
- [Roadmap](docs/roadmap.md)
- [Registro de decisões](docs/decisoes.md)

## Status

MVP e extras concluídos. Em uso diário no meu celular.

- [x] Cadastro, edição e arquivamento de hábitos
- [x] Tela de hábitos arquivados: ver, restaurar e excluir definitivamente
- [x] Marcação diária
- [x] Dias de descanso por hábito, com histórico
- [x] Saudação personalizada
- [x] Constância por dias ativos
- [x] Marcar dias anteriores
- [x] Gráfico de progresso (anel do mês por hábito)
- [x] Tema claro, escuro e automático
- [x] Lembrete diário por notificação local
- [x] Ícone e tela de carregamento

## Licença

Veja o arquivo [LICENSE](LICENSE).
