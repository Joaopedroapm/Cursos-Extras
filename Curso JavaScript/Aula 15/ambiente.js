let num = [5, 8, 2, 9, 3]
console.log(`O vetor inicial é ${num}.`)

num[5] = 6 // Adiciona um elemento na posição que eu informei.
num.push(1, 4, 7) // Adiciona um elemento nas posições finais.
num.sort() // Ordena os elementos.
num.push(1) 

console.log(`O vetor tem ${num.length} posições e os elementos são ${num}.`)
console.log(num[5]) // Mostra na tela o elemento que está no índice(chave ou key) solicitado.