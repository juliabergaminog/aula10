//a) calcular e mostrar a soma e a média de 5 números fornecidos como entrada.
let num;
let soma = 0;
for (let i = 1; i<=5; i++){
    num = parseInt(prompt(`Digite um numero: ${i}`));
    soma += num;

}
alert(`A media dos numeros é ${media} e a media é ${(media/5).toFixed(2)}`);