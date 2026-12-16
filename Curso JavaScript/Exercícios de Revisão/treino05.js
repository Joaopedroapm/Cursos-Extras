/*
TREINO 05 - CONDIÇÕES

Calcule o preço do ingresso de cinema. O preço inteiro é R$ 40.

REGRAS:
    - Idade menor que 0 ou maior que 120: mostre "[ERRO] Idade inválida!"
    - Até 5 anos: não paga
    - De 6 a 17 anos, 60 anos ou mais, ou estudante de qualquer idade: meia
    - Nos outros casos: inteira

TESTE TODOS ESTES CASOS (troque os valores e execute de novo):
    idade   estudante   SAÍDA ESPERADA
    -3      false       [ERRO] Idade inválida!
    5       true        Entrada gratuita!
    6       false       Meia-entrada: R$ 20
    17      false       Meia-entrada: R$ 20
    18      false       Inteira: R$ 40
    25      true        Meia-entrada: R$ 20
    60      false       Meia-entrada: R$ 20
    130     false       [ERRO] Idade inválida!

DICA: comece eliminando os casos inválidos. Depois disso, os próximos
testes já podem confiar que a idade é válida.

PARA PENSAR:
    - O que acontece com a criança de 5 anos estudante se você testar a
      meia-entrada antes da gratuidade?
    - Por que a tabela testa justamente 5, 6, 17, 18 e 60?

DESAFIO: às quartas-feiras todo mundo que paga, paga meia. Crie a variável
diaSemana (0 = domingo ... 6 = sábado) e inclua essa regra.
*/

let idade = 25
let estudante = true

// SEU CÓDIGO AQUI

