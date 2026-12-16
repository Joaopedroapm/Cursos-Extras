let valores = [5, 8, 2, 9, 3]
valores.push(1, 4, 6, 7)
valores.sort()

/*console.log(valores[0])
console.log(valores[1])
console.log(valores[2])
console.log(valores[3])
console.log(valores[4])
console.log(valores[5])

for ( let pos=0; pos < valores.length; pos++) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}*/

for (let pos in valores) {
    console.log(`A posição ${pos} tem o valor ${valores[pos]}`)
}
let pos = 7
console.log(`O valor ${pos} está na posição ${valores.indexOf(pos)}`) // Mostra se o valor informado existe dentro da array e em qual posição de índice o valor está.

