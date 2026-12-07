# Histórias de usuário

Princípio do app: incentivar a constância, sem pressão, culpa ou cobrança por dias perdidos.

## MVP

1. Como usuário, quero **cadastrar um hábito**, para ter o que acompanhar.
2. Como usuário, quero **ver os hábitos de hoje**, para saber o que falta fazer.
3. Como usuário, quero **marcar e desmarcar um hábito como feito**, para registrar meu progresso e corrigir erros.
4. Como usuário, quero **editar e arquivar um hábito**, para manter minha lista atualizada sem perder o histórico.

## Extras

5. **Dias de descanso por hábito:** como usuário, quero escolher os dias de descanso de cada hábito e poder mudá-los depois, para o app se adaptar à minha rotina (hobby e obrigação têm ritmos diferentes).
   - Mudar o descanso só afeta o futuro; o passado nunca é recalculado.
6. **Constância por dias ativos:** como usuário, quero ver quantos dias ativos tive (por exemplo, 4 de 6 na semana), para acompanhar minha constância sem ser punido por um dia perdido.
   - Dias de descanso não contam como falha.
7. **Lembrete único diário:** como usuário, quero receber um só lembrete por dia, para ser incentivado a voltar sem pressão.
   - Cita apenas os hábitos ativos no dia.
   - Não é enviado se todos os hábitos estiverem em descanso.
   - Tom neutro e convidativo, nunca de cobrança.
8. **Progresso positivo:** como usuário, quero ver um anel do mês para cada hábito, ao tocar nele, para acompanhar minha evolução sem poluir a tela.
9. **Hábitos arquivados:** como usuário, quero ver os hábitos arquivados, restaurá-los e, se quiser, excluí-los de vez, para manter a lista limpa sem perder histórico por acidente.
   - Arquivar e restaurar nunca apagam registros nem regras de descanso.
   - A exclusão definitiva só existe a partir dos arquivados, com um aviso de que não tem volta.
10. **Dias arquivados fora do progresso:** como usuário, quero que os dias em que um hábito ficou arquivado não contem no progresso, para voltar a ele sem ser cobrado pelo tempo em que ficou parado.
    - Esses dias ficam em branco e não podem ser marcados.
    - O dia da restauração já conta como ativo.

## Fora do escopo (por enquanto)

- Reorganização automática da rotina ao mudar o descanso.
