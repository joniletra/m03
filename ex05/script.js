
// Contar números positivos e negativos
function contarSinais(numeros) {
    let positivos = 0;
    let negativos = 0;

    for (let numero of numeros) {
        if (numero > 0) {
            positivos++;
        } else if (numero < 0) {
            negativos++;
        }
    }

    return [positivos, negativos];
}

// Contar números pares e ímpares
function contarPares(numeros) {
    let pares = 0;
    let impares = 0;

    for (let numero of numeros) {
        if (numero % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    return [pares, impares];
}

// Encontrar o maior número
function maiorNumero(numeros) {
    return Math.max(...numeros);
}

// Encontrar o menor número
function menorNumero(numeros) {
    return Math.min(...numeros);
}

// Calcular a média
function calcularMedia(numeros) {
    let soma = 0;

    for (let numero of numeros) {
        soma += numero;
    }

    return soma / numeros.length;
}

// Analisar os números
function analisar(numeros) {
    if (numeros.length === 0) {
        return "A lista está vazia.";
    }

    let sinais = contarSinais(numeros);
    let pares = contarPares(numeros);

    return "Números: " + numeros.join(", ") + "<br>" +
        "Positivos: " + sinais[0] + "<br>" +
        "Negativos: " + sinais[1] + "<br>" +
        "Pares: " + pares[0] + "<br>" +
        "Ímpares: " + pares[1] + "<br>" +
        "Maior: " + maiorNumero(numeros) + "<br>" +
        "Menor: " + menorNumero(numeros) + "<br>" +
        "Média: " + calcularMedia(numeros) + "<br><br>";
}

// Testar com diferentes listas
let numeros1 = [10, -5, 8, 0, 3, -2];
let numeros2 = [];
let numeros3 = [7];

document.getElementById("resultados").innerHTML =
    analisar(numeros1) +
    analisar(numeros2) + "<br><br>" +
    analisar(numeros3);
