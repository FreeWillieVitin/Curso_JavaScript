// Avaliação de curto-circuito em JavaScript
/*O que é avaliação de curto-circuito?
    A avaliação de curto-circuito é um comportamento dos operadores lógicos em que a avaliação de uma expressão para assim que o resultado final é determinado.
    Isso significa que, em uma expressão lógica, se o resultado puder ser determinado antes de avaliar todas as partes da expressão, o restante não será avaliado.
    Em JavaScript, os operadores lógicos que suportam avaliação de curto-circuito são o AND (&&) e o OR (||).
    Em JavaScript tudo pode ser avaliado em um contexto booleano, ou seja, em true ou false. Valores que são considerados false em um contexto booleano são chamados de "falsy" e incluem:
    FALSY VALUES:
    - false
    - 0 (zero)
    - '' (string vazia)
    - "" (string vazia)
    - `` (template string vazia)
    - null
    - undefined
    - NaN (Not a Number)
    Todos os outros valores são considerados "truthy", ou seja, são avaliados como true em um contexto booleano.
*/
console.log('-----------------------------------------------------------Avaliação de Curto-Circuito Falsy &&-----------------------------------------------------------');
console.log('Victor Hugo' && 0 && 'Marieli'); // Retorna 0, pois é o primeiro valor falsy encontrado

function falaOi() {
    return 'Oi';
}

const vaiExecutar = 0; // Valor falsy 0
console.log(vaiExecutar && falaOi()); // A função não será executada, pois o primeiro valor é falsy

console.log('----------------------------------------------------------Avaliação de Curto-Circuito Truthy &&----------------------------------------------------------------');
console.log('Victor Hugo' && 'Marieli'); // Retorna 'Marieli', pois todos os valores são truthy, retornando o último valor

function falaOi2() {
    return 'Oi';
}
const vaiExecutar2 = 'Victor Hugo'; // Valor truthy 'Victor Hugo'
console.log(vaiExecutar2 && falaOi2()); // A função será executada, pois o primeiro valor é truthy

console.log('-----------------------------------------------------------Avaliação de Curto-Circuito Truthy ||-----------------------------------------------------------');
console.log(0 || false || null || 'Marieli' || true); // Retorna 'Marieli', pois é o primeiro valor truthy encontrado

const corUsuario = null; // Valor falsy null
const corPadrao = corUsuario || 'Preto'; // Se corUsuario for falsy, corPadrao será 'Preto'
console.log(corPadrao); // 'Preto'
