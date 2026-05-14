//c) ler dez números e mostrar o produto dos ímpares e a soma dos pares.

let somaPares = 1;
let produtoImpares = 0;

for (let i = 1; i <=10; i++){
    let numero = parseInt(prompt(`Digite um numero ${i}:`))
    if (numero % 2 ==0){
        somaPares += numero;
    }
    produtoImpares *= numero;
}
console.log(`A soma dos numeros pares sao: ${somaPares}`);
console.log(`O produto dos numeros é: ${produtoImpares}`);
