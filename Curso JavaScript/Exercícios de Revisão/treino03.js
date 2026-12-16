/*
TREINO 03 - TRATAMENTO DE DADOS

Os dados abaixo vieram de um formulário, então TODOS chegaram como string.
Trate os dados e mostre um resumo da compra.

REGRAS:
    - O nome do cliente aparece em maiúsculas, seguido da quantidade de letras
    - O preço veio com vírgula, e o JavaScript só entende ponto decimal
    - O total deve aparecer no formato de moeda brasileira

SAÍDA ESPERADA:
    Cliente: MARIA (5 letras)
    3 unidades de R$ 1.299,90
    Total: R$ 3.899,70

DICA: .replace(',', '.') troca a vírgula pelo ponto. Para moeda, use
.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})

PARA PENSAR:
    - Qual a diferença entre Number('12.7'), Number.parseInt('12.7')
      e Number.parseFloat('12.7')?
    - O que Number('1299,90') devolve? E Number('')? Teste os dois.
    - Qual o tipo do resultado de .toFixed(2)? Confira com typeof.

DESAFIO: mostre também o total com 10% de desconto (R$ 3.509,73).
*/

let nome = 'Maria'
let preco = '1299,90'
let quantidade = '3'

// SEU CÓDIGO AQUI

