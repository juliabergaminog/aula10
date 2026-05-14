//b) calcular e mostrar o produto de 10 números fornecidos como entrada.
let produto = 1;

for(let i = 1; i <= 10; i++){
    num = parseInt(prompt(`Digite um numero:`));
    produto*=num;
}

alert(`O produto dos numeros é ${produto}`);