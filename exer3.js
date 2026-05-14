//peça ao usuario um numero e mostre a tabuada dele de 1 até 10

let numero = parseInt(prompt(`Digite um numero para a tabuada`));
for (let i = 1; i <=10; i++){
    console.log(`${numero} x ${i} = ${numero*i}`);
}