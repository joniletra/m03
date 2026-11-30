
// 1. Soma
function add(a, b) {
    return a + b;
}

// 2. Subtração
function subtract(a, b) {
    return a - b;
}

// 3. Multiplicação
function multiply(a, b) {
    return a * b;
}

// 4. Divisão
function divide(a, b) {
    if (b === 0) {
        return "Não é possível dividir por zero";
    }
    return a / b;
}

// 5. Média
function average(numeros) {
    let soma = 0;

    for (let numero of numeros) {
        soma += numero;
    }

    return soma / numeros.length;
}

// 6. Maior número
function max(numeros) {
    return Math.max(...numeros);
}

// 7. Menor número
function min(numeros) {
    return Math.min(...numeros);
}


// Testar as funções
let numeros = [10, 20, 30, 40];

let resultados = "";

resultados += "10 + 5 = " + add(10, 5) + "\n";
resultados += "10 - 5 = " + subtract(10, 5) + "\n";
resultados += "10 x 5 = " + multiply(10, 5) + "\n";
resultados += "10 / 5 = " + divide(10, 5) + "\n";
resultados += "Média de [10, 20, 30, 40] = " + average(numeros) + "\n";
resultados += "Maior de [10, 20, 30, 40] = " + max(numeros) + "\n";
resultados += "Menor de [10, 20, 30, 40] = " + min(numeros);

document.getElementById("resultados").style.whiteSpace = "pre-line";
document.getElementById("resultados").textContent = resultados;
