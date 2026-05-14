//use um laço for para ler esses 5 num e no final imprimir qual foi o maior valor digitado

let maior = 0;

for (let i = 1; i <= 5; i++) {
    let num = Number(prompt(`Digite o ${i} número:`));

    if (i == 1 || num > maior) {
        maior = num;
    }
}

console.log(`o maior valor digitado foi ${maior}`);