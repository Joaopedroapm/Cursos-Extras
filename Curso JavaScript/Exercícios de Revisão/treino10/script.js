/*
TREINO 10 - TUDO JUNTO: CONTROLE DE GASTOS

O HTML e o CSS já estão prontos. Você só precisa programar este arquivo.
Abra o modelo.html no navegador para testar.

BOTÃO "ADICIONAR":
    - Se o gasto estiver vazio ou não for maior que zero, mostre um alert de erro
    - Se for válido, guarde no array gastos e mostre na lista (<select>)
    - Limpe o campo, devolva o foco para ele e apague o resumo antigo

BOTÃO "VER RESUMO" (o resultado aparece na div res):
    - Se não houver gastos ou o orçamento não for maior que zero, mostre um alert
    - Mostre: quantidade de gastos, total, média e maior gasto
    - Mostre a situação do orçamento:
        total até 80% do orçamento:          "Tudo sob controle!"
        acima de 80%, até 100%:              "Atenção, está quase no limite!"
        acima de 100%:                       "Orçamento estourado!"

TESTE: orçamento 500 e gastos 100, 250 e 70
    Quantidade: 3
    Total: R$ 420,00
    Média: R$ 140,00
    Maior gasto: R$ 250,00
    Atenção, está quase no limite!

Adicione mais 100 e veja o resumo de novo: total R$ 520,00, orçamento estourado!

SUGESTÃO DE ETAPAS (teste cada uma antes de ir para a próxima):
    1) Pegue o valor do campo e mostre com console.log (veja com F12)
    2) Valide o valor
    3) Guarde no array e crie a <option> (reveja o exercício 017, da tabuada)
    4) Crie as funções somar(lista), maiorValor(lista) e moeda(valor)
    5) Monte o resumo usando essas funções

PARA PENSAR:
    - Por que o array gastos é criado FORA das funções?
    - O que melhorou por separar somar, maiorValor e moeda em funções?

DESAFIO: crie um botão "Limpar" que apaga o array, a lista e o resumo.
*/

let gastos = []

function adicionar() {
    // SEU CÓDIGO AQUI

}

function resumo() {
    // SEU CÓDIGO AQUI

}
