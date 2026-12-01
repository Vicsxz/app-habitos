# Modelagem de dados

Banco local (expo-sqlite). Configurações simples (nome do usuário, lembrete) ficam no AsyncStorage.

## Tabelas

### habitos

| Campo        | Tipo    | Observação                                      |
| ------------ | ------- | ----------------------------------------------- |
| id           | INTEGER | chave primária                                  |
| nome         | TEXT    | obrigatório                                     |
| criado_em    | TEXT    | data 'AAAA-MM-DD'                               |
| arquivado_em | TEXT    | data 'AAAA-MM-DD'; vazio se o hábito está ativo |

### regras_descanso

| Campo         | Tipo    | Observação                                                          |
| ------------- | ------- | ------------------------------------------------------------------- |
| id            | INTEGER | chave primária                                                      |
| habito_id     | INTEGER | aponta para habitos.id                                              |
| vigente_desde | TEXT    | data 'AAAA-MM-DD'                                                   |
| dias          | TEXT    | dias da semana de descanso, ex.: '0,6' (0 = domingo ... 6 = sábado) |

### registros

| Campo     | Tipo    | Observação             |
| --------- | ------- | ---------------------- |
| id        | INTEGER | chave primária         |
| habito_id | INTEGER | aponta para habitos.id |
| data      | TEXT    | data 'AAAA-MM-DD'      |

Restrição: único por (habito_id, data), para não marcar o mesmo dia duas vezes.

## Decisões

- **Datas como texto 'AAAA-MM-DD':** o que importa é o dia no calendário do usuário, não o instante. Evita bugs de fuso horário perto da meia-noite, e o texto nesse formato ordena corretamente.
- **Descanso com histórico:** mudar o descanso cria uma nova linha em regras_descanso com vigente_desde = hoje; a linha antiga nunca é alterada. Para saber se um dia D é descanso, vale a regra com o maior vigente_desde menor ou igual a D. O passado nunca é recalculado.
- **Arquivar em vez de excluir:** nenhum dado é apagado de forma definitiva. O hábito arquivado some das listas (filtro arquivado_em IS NULL), mas mantém registros e regras, e pode ser restaurado.
- **Chaves estrangeiras:** exigem PRAGMA foreign_keys = ON ao abrir o banco.
- **Dias de descanso como texto:** simples de ler e depurar.

## Fora do MVP

- Tela para ver e restaurar hábitos arquivados.
