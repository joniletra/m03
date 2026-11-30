
// 1. Contar números de 1 a 15
let contagem = "";

for (let i = 1; i <= 15; i++) {
    contagem += i + " ";
}

document.getElementById("contagem").textContent = contagem;


// 2. Somar números de 1 a 20
let soma = 0;

for (let i = 1; i <= 20; i++) {
    soma += i;
}

document.getElementById("soma").textContent = "Soma: " + soma;


// 3. Encontrar o maior número
let numeros = [10, 35, 2, 80, 15];
let maior = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}

document.getElementById("maior").textContent = "Maior: " + maior;


// 4. Tabuada do 8
let tabuada = "";

for (let i = 1; i <= 10; i++) {
    tabuada += "8 x " + i + " = " + (8 * i) + "\n";
}

document.getElementById("tabuada").style.whiteSpace = "pre-line";
document.getElementById("tabuada").textContent = tabuada;
