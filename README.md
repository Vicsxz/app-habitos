# App Hábitos

Aplicativo mobile para rastrear hábitos diários, com foco em simplicidade e uso offline.

> 🚧 Projeto em desenvolvimento.

## Sobre o projeto

Projeto de portfólio feito durante o curso de Análise e Desenvolvimento de Sistemas.
O objetivo é permitir cadastrar hábitos, marcar o que foi cumprido a cada dia e
acompanhar a evolução ao longo do tempo.

## Tecnologias

- React Native
- Expo
- TypeScript
- expo-sqlite (armazenamento local)

## Como rodar

Pré-requisitos: Node.js (LTS) e o app Expo Go no celular Android.

    git clone https://github.com/Vicsxz/app-habitos.git
    cd app-habitos
    npm install
    npx expo start

Depois, abra o app no Expo Go.

## Status

- [x] Cadastro, edição e arquivamento de hábitos
- [x] Tela de hábitos arquivados: ver, restaurar e excluir definitivamente
- [x] Marcação diária
- [x] Dias de descanso por hábito, com histórico
- [x] Saudação personalizada
- [ ] Constância por dias ativos
- [x] Marcar dias anteriores
- [ ] Lembrete diário (adiado: depende de um development build)
- [x] Gráfico de progresso (anel do mês por hábito)
