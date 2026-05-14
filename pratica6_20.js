//Faça um programa que receba várias idades e que calcule e mostre a média das idades digitadas. Finalize digitando idade igual a 0.
let idade;
let soma = 0;
let contador = 0;

idade = parseInt(prompt(`Digite uma idade e use o 0 para parar de executar o programa`));

while (idade > 0){
    soma += idade;
    contador ++;

    idade = parseInt(prompt("Digite uma idade"));

}

if (contador){
    alert(`A media é ${soma/contador}`)
}
else{
    alert(`O numero 0 foi digitado, por isso, o programa foi pausado`)
}
