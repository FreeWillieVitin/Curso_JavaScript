/*
Operadores Lógicos
&& : E (AND)
|| : OU (OR)
!  : NÃO (NOT)
*/
//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
console.log('--------------------------------------------------------------Operador Lógico E (&&)----------------------------------------------------------------');
console.log(true && true && true && true); // Todas as expressões precisam ser verdadeiras para retornar true
console.log(true && true && false && true); // Se uma delas for falsa, o resultado será false

const expressaoAnd = true && true && true && true; // Todas as expressões são verdadeiras
console.log(expressaoAnd); // true

//Exemplo prático
const usuario = 'Victor';
const senha = '123456';

const vaiLogar = usuario === 'Victor' && senha === '123456'; // Ambas as condições precisam ser verdadeiras para o usuário logar
const vaiLogar2 = usuario === 'Victor' && senha === '12345'; // Uma das condições não é verdadeira, então o usuário não loga
console.log(vaiLogar); // true
console.log(vaiLogar2); // false

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
console.log('--------------------------------------------------------------Operador Lógico OU (||)----------------------------------------------------------------');
console.log(true || false || false || false); // Apenas uma das expressões precisa ser verdadeira para retornar true
console.log(false || false || false || false); // Se todas forem falsas, o resultado será false

const expressaoOr = false || false || true || false; // Apenas uma das expressões é verdadeira
console.log(expressaoOr); // true

//Exemplo prático  
const usuario1 = 'Victor';
const senha1 = '123456';
const vaiLogar3 = usuario1 === 'Victor' || senha1 === '12345'; // Tomar cuidado ao usar o or, pois apenas uma das condições precisa ser verdadeira para o usuário logar

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------
console.log('--------------------------------------------------------------Operador Lógico NÃO (!)-----------------------------------------------------------------');
// O operador NOT inverte o valor lógico da expressão e de forma incomum mas pode ser usada diversas vezes
console.log(true); // true
console.log(!true); // false
console.log(!false); // true
console.log(!!true); // true
console.log(!!!true); // false
