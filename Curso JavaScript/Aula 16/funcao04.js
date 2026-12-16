function fatorial /*nome para a função*/ (n /*parâmetro da função*/) {
    let fat = 1 
    for (let c = n; c > 1; c--) {
        fat *= c /*ação*/
    }
    return fat /*retorno*/
}

console.log(fatorial(5)) /*chamada*/

/*

5 ! = 5 x 4 x 3 x 2 x 1

*/