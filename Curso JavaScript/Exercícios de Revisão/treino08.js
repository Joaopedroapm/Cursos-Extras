/*
TREINO 08 - VARIÁVEIS COMPOSTAS (ARRAYS)

Analise as notas de uma turma. Seu código deve continuar funcionando se o
array mudar de tamanho, então nada de escrever 7 no lugar de notas.length!

MOSTRE:
    1) a quantidade de notas
    2) a média, com 2 casas decimais
    3) a maior nota e a posição dela
    4) a menor nota e a posição dela
    5) quantas notas ficaram acima da média
    6) se existe nota 8 e se existe nota 6

SAÍDA ESPERADA:
    Quantidade: 7
    Média: 6.71
    Maior: 10 (posição 1)
    Menor: 3 (posição 6)
    Acima da média: 4
    Nota 8: encontrada na posição 3
    Nota 6: não encontrada

DICA: para achar a maior, comece supondo que ela é a primeira (notas[0]).
Percorra o array e, quando encontrar uma maior, troque o seu palpite.

PARA PENSAR:
    - Por que são necessárias duas repetições para o item 5?
    - O que indexOf devolve quando não encontra o valor?
    - Se todas as notas fossem negativas, começar a maior em 0 daria certo?

DESAFIO: execute notas.sort() e mostre o array. O 10 foi parar no lugar
errado! Isso acontece porque sort() compara os valores como TEXTO.
Corrija com notas.sort((a, b) => a - b) e compare os dois resultados.
*/

let notas = [7.5, 10, 4, 8, 5.5, 9, 3]

// SEU CÓDIGO AQUI

