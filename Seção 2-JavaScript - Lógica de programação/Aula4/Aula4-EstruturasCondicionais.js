/* Estruras condicionais
if (se)
else (senao)
else if (senao se)

Podemos usar operadores lógicos para combinar condições:
&& (AND) -> E -> Todas as condições precisam ser verdadeiras para o resultado final ser verdadeiro
|| (OR) -> OU -> Apenas uma das condições precisa ser verdadeira para o resultado final ser verdadeiro
! (NOT) -> NÃO -> Inverte o valor booleano de uma condição

É possivel ter vários else if em uma estrutura condicional
*/
console.log('-------------------------------------------------------------Estruturas Condicionais---------------------------------------------------------------');
console.log('--------------------------------------------------------------Estrutura if, else if----------------------------------------------------------------');
const hora = 50;
if (hora >= 0 && hora <= 11) {
    console.log('Bom dia!');
} else if (hora >= 12 && hora <= 17) {
    console.log('Boa tarde!');
} else if (hora >= 18 && hora <= 23) {
    console.log('Boa noite!');
} else {
    console.log('Hora inválida, mas tenha um dia feliz!');
}

const tenhoDinheiro = 0;
if (tenhoDinheiro) {
    console.log('Vou ao cinema!');
} else {
    console.log('Fico em casa!');
}
console.log('');
console.log('----------------------------------------------------------------Estrutura if, else if parte 2-------------------------------------------------------------------');
const numero = 10;
if (numero >= 0 && numero <= 5) {
    console.log('Esse número está entre 0 e 5!');
} else if (numero >= 6 && numero <= 8) {
    console.log('Esse número está entre 6 e 8!');
} else if (numero >= 9 && numero <= 11) {
    console.log('Esse número está entre 9 e 11!');
} else {
    console.log('O numero não está entre 0 e 11!');
}