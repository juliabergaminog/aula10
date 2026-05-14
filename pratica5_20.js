//e) ler a idade de 15 pessoas; mostrar:
//a. quantidade de crianças (0 a 12 anos)
//b. quantidade de jovens de (13 a 19 anos)
//c. quantidade de adultos (20 a 60 anos)
//d. quantidade de idosos (maiores que 60 anos)
//e. ler o sexo de 10 pessoas. Garantir que o sexo será (F/M). Mostrar a quantidade de mulheres e a quantidade de homens.

let idade;
let crianca = 0;
let jovem = 0;
let adulto = 0;
let idoso = 0;
let sexo;
let homem = 0;
let mulher = 0;

for(let i = 1; i<=15; i++){
    idade = parseInt(prompt(`Digite sua idade aqui: ${i}`))
    if(idade <= 12){
        crianca ++;
    }
    else if(idade >= 13 && idade <= 19){
        jovem ++;
    }
    else if(idade >=20 && idade <= 60){
        adulto++;
    }
    else{
        idoso ++;
    }
}

alert(`Contem: \n ${crianca} crianças, \n ${jovem} jovens, \n ${adulto} adultos, \n ${idoso} idosos.`);

for (let s = 1; s <= 10; s++){
    sexo = prompt(`Digite seu sexo aqui:(M/F) ${s}`).toUpperCase()

if(sexo == "M"){
    homem++
}
else{
    mulher++
}
}
alert(`Contem: \n ${mulher}, mulheres e ${homem} homens.`)
