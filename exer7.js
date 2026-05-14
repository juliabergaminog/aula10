let num = parseInt(prompt("digite um número:"));
let fatorial=1;
 
for (let i = num; i >= 1; i--){
    fatorial *= i;
    console.log(`O valor parcial do fatorial de ${num}! é ${fatorial}`)
}
console.log(`Resultado de fatorial de "${num}": ${fatorial}`);