/*
Operadores de comparação
>   : maior que
>=  : maior que ou igual a
<   : menor que
<=  : menor que ou igual a
==  : igualdade (valor)
=== : igualdade estrita (valor e tipo)
!=  : diferente (valor)
!== : diferente estrito (valor e tipo)
*/
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é maior que 5 e armazenando o resultado na variável "expressao"
console.log('-----------------------------------------------------------Operador de comparação Maior que(>)---------------------------------------------------------------'); 
const expressao = 10 > 5;
console.log(expressao); // true
console.log(10 > 5); // true
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é maior ou igual a 5 e armazenando o resultado na variável "expressao1"
console.log('------------------------------------------------------Operador de comparação Maior ou igual a(>=)------------------------------------------------------------'); 
const expressao1 = 10 >= 5;
console.log(expressao1); // true

console.log(10 >= 10); // true
console.log(5 >= 10); // false
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é menor que 5 e armazenando o resultado na variável "expressao2"
console.log('-----------------------------------------------------------Operador de comparação Menor que(<)---------------------------------------------------------------'); 
const expressao2 = 10 < 5;
console.log(expressao2); // false

console.log(10 < 10); // false
console.log(5 < 10); // true

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é menor ou igual a 5 e armazenando o resultado na variável "expressao3"
console.log('------------------------------------------------------Operador de comparação Menor ou igual a(<=)------------------------------------------------------------'); 
const expressao3 = 10 <= 5;
console.log(expressao3); // false

// Exemplo com variáveis
const num1 = 10; // Pode ser feita a comparação entre variáveis também
const num2 = 11;
const comparacao = num1 <= num2;
console.log(comparacao); // true

console.log(10 <= 10); // true
console.log(5 <= 10); // true

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é igual a 11 e armazenando o resultado na variável "expressao4"
console.log('---------------------------------------------------------Operador de comparação Igualdade(==)--------------------------------------------------------------');
const num3 = 10;
const num4 = 11;
const comparacao1 = num3 == num4;
console.log(comparacao1); // false

//Checando se 10 é igual a '10' porém com tipos diferentes (number e string) e isso pode ser incorreto em algumas situações
const num5 = 10;
const num6 = '10';
const comparacao2 = num5 == num6;
console.log(comparacao2); // true

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é igual a 11 e armazenando o resultado na variável "expressao5"
console.log('-------------------------------------------------------Operador de comparação Igualdade estrita(===)-----------------------------------------------------------');
const num7 = 10;
const num8 = 11;
const comparacao3 = num7 === num8;
console.log(comparacao3); // false

//Checando se 10 é igual a '10' porém com tipos diferentes (number e string) e isso é considerado incorreto
const num9 = 10;
const num10 = '10';
const comparacao4 = num9 === num10;
console.log(comparacao4); // false

console.log(10 === 10); // true

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é diferente de 11 e armazenando o resultado na variável "expressao6"
console.log('--------------------------------------------------------Operador de comparação Diferente(!=)---------------------------------------------------------------');
const num11 = 10;
const num12 = 11;
const comparacao5 = num11 != num12;
console.log(comparacao5); // true

console.log(10 != 10); // false
console.log(10 != '10'); // false
console.log(10 != 5); // true

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Checando se 10 é diferente de '10' porém com tipos diferentes (number e string) e isso é considerado incorreto
console.log('------------------------------------------------------Operador de comparação Diferente estrito(!==)----------------------------------------------------------');
const num13 = 10;
const num14 = '10';
const comparacao6 = num13 !== num14;
console.log(comparacao6); // true   

console.log(10 !== 10); // false
console.log(10 !== '10'); // true
console.log(10 !== 5); // true
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------