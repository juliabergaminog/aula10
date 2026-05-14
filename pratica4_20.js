//d) ler a idade de 8 pessoas e mostrar a menor idade.
let maior = 150
let num;
for (let cont=0; cont<=8; cont++){
    num=parseInt(prompt(`Digite um numero`))
    if(num>maior){
        maior=num
    }
}
console.log(`O maior numero é ${maior}`);