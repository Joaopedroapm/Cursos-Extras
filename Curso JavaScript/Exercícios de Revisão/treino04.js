/*
TREINO 04 - OPERADORES

Parte A: Um vídeo tem 7384 segundos. Converta para horas, minutos e segundos.

Parte B: Usando só operadores (sem if!), mostre true ou false para:
    1) numero é par?
    2) numero está entre 10 e 50, incluindo os dois?
    3) numero NÃO é múltiplo de 5?

SAÍDA ESPERADA:
    7384 segundos = 2h 3min 4s
    É par? true
    Está entre 10 e 50? true
    Não é múltiplo de 5? true

DICA: Math.floor(7.9) devolve 7 (descarta a parte decimal).
O operador % devolve o resto da divisão: 130 % 60 é 10, ou seja,
130 segundos são 2 minutos e SOBRAM 10 segundos.

PARA PENSAR:
    - Por que 10 < numero < 50 não funciona como na matemática?
      Teste com numero = 100.
    - Qual a diferença entre == e ===? Teste 5 == '5' e 5 === '5'.
    - Quanto dá 5 + 3 * 2 ** 2? Resolva no papel antes de testar.

DESAFIO: um caixa eletrônico vai entregar R$ 286. Calcule quantas notas de
100, 50, 20, 10 e 5 e quantas moedas de 1 ele usa, com o mínimo possível.
(Resposta: 2 de 100 e 1 de cada uma das outras)
*/

let totalSegundos = 7384
let numero = 42

// SEU CÓDIGO AQUI

