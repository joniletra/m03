
// 1. Equivalente a map
function meuMap(array, funcao) {
    let resultado = [];

    for (let i = 0; i < array.length; i++) {
        resultado.push(funcao(array[i]));
    }

    return resultado;
}

// 2. Equivalente a filter
function meuFilter(array, funcao) {
    let resultado = [];

    for (let numero of array) {
        if (funcao(numero)) {
            resultado.push(numero);
        }
    }

    return resultado;
}

// 3. Equivalente a find
function meuFind(array, funcao) {
    for (let numero of array) {
        if (funcao(numero)) {
            return numero;
        }
    }

    return undefined;
}

// 4. Equivalente a reduce
function meuReduce(array, funcao, inicial) {
    let resultado = inicial;

    for (let numero of array) {
        resultado = funcao(resultado, numero);
    }

    return resultado;
}

// 5. Equivalente a includes
function meuIncludes(array, valor) {
    for (let numero of array) {
        if (numero === valor) {
            return true;
        }
    }

    return false;
}

// 6. Equivalente a reverse
function meuReverse(array) {
    let resultado = [];

    for (let i = array.length - 1; i >= 0; i--) {
        resultado.push(array[i]);
    }

    return resultado;
}


// Testar as funções
let numeros = [1, 2, 3, 4, 5];

let dobro = meuMap(numeros, n => n * 2);
let pares = meuFilter(numeros, n => n % 2 === 0);
let primeiroMaior = meuFind(numeros, n => n > 3);
let soma = meuReduce(numeros, (a, b) => a + b, 0);
let existe = meuIncludes(numeros, 3);
let invertido = meuReverse(numeros);

let resultados = "";

resultados += "Array original: " + numeros + "\n";
resultados += "Map (dobro): " + dobro + "\n";
resultados += "Filter (pares): " + pares + "\n";
resultados += "Find (maior que 3): " + primeiroMaior + "\n";
resultados += "Reduce (soma): " + soma + "\n";
resultados += "Includes (existe 3): " + existe + "\n";
resultados += "Reverse: " + invertido;

document.getElementById("resultados").style.whiteSpace = "pre-line";
document.getElementById("resultados").textContent = resultados;
