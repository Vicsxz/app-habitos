# Wireframes

Rascunhos de baixa fidelidade: mostram a organização das telas, não o visual final.

## Navegação

- Abas: Hoje, Progresso, Ajustes.
- O formulário de hábito abre por cima das abas (sem aba própria) e serve para criar e editar.

## 1. Hoje

```
┌──────────────────────────────┐
│ Boa tarde, Nome              │
│ ter, 1 de dez                │
├──────────────────────────────┤
│ [ ] Ler 20 minutos           │
│ [x] Caminhar                 │
│ [ ] Estudar programação      │
│                              │
│ Em descanso hoje:            │
│  · Violão                    │
│                              │
│                         (+)  │
├──────────────────────────────┤
│  Hoje | Progresso | Ajustes  │
└──────────────────────────────┘
```

- A saudação muda conforme a hora (bom dia, boa tarde, boa noite).
- O nome é opcional: se não houver, mostra só a saudação.
- Hábitos em descanso aparecem separados e sem caixa de marcar.
- O botão (+) abre o formulário de hábito.

## 2. Formulário de hábito (criar e editar)

```
┌──────────────────────────────┐
│ < Novo hábito                │
├──────────────────────────────┤
│ Nome                         │
│ [_______________________]    │
│                              │
│ Dias de descanso             │
│ (D)(S)(T)(Q)(Q)(S)(S)        │
│                              │
│ [ Salvar ]                   │
│ [ Arquivar ]  (só na edição) │
└──────────────────────────────┘
```

## 3. Progresso

```
┌──────────────────────────────┐
│ Progresso                    │
├──────────────────────────────┤
│ Ler 20 minutos               │
│ Esta semana: 4 de 6 dias     │
│ ●●●●○○   (descanso: dom)     │
│        ╭──────────╮          │
│        │  12/20   │          │
│        ╰──────────╯          │
│       dezembro de 2026       │
│                              │
│ Caminhar                     │
│ Esta semana: 5 de 6 dias     │
│ ●●●●●○                       │
│                              │
│ Toque no nome para ver o mês │
├──────────────────────────────┤
│  Hoje | Progresso | Ajustes  │
└──────────────────────────────┘
```

- O texto destaca o que foi feito, nunca o que falhou.
- Tocar no nome de um hábito abre o anel do mês (dias feitos sobre os possíveis), que enche com uma animação.

## 4. Ajustes

```
┌──────────────────────────────┐
│ Ajustes                      │
├──────────────────────────────┤
│ Seu nome (opcional)          │
│ [_______________________]    │
│                              │
│ Lembrete diário              │
│ Ativado              [ligado]│
│ Horário             [ 20:00 ]│
└──────────────────────────────┘
```

- O nome é guardado no AsyncStorage e usado na saudação da tela Hoje.
