
// 1. Contar caracteres
function contarCaracteres(texto) {
    return texto.length;
}

// 2. Inverter o texto
function inverterTexto(texto) {
    return texto.split("").reverse().join("");
}

// 3. Contar palavras
function contarPalavras(texto) {
    let palavras = texto.trim().split(/\s+/);

    if (texto.trim() === "") {
        return 0;
    }

    return palavras.length;
}

// 4. Procurar uma palavra
function procurarPalavra(texto, palavra) {
    if (palavra === "") {
        return false;
    }

    return texto.includes(palavra);
}

// 5. Verificar palíndromo
function verificarPalindromo(texto) {
    let limpo = texto.replace(/[^a-zA-Z0-9]/g, "");

    if (limpo === "") {
        return false;
    }

    return limpo === inverterTexto(limpo);
}

// Analisar o texto introduzido
function analisar() {
    let texto = document.getElementById("texto").value;
    let palavra = document.getElementById("palavra").value;

    let resultados = "";

    resultados += "Caracteres: " + contarCaracteres(texto) + "<br>";
    resultados += "Texto invertido: " + inverterTexto(texto) + "<br>";
    resultados += "Número de palavras: " + contarPalavras(texto) + "<br>";
    resultados += "Palavra encontrada: " + procurarPalavra(texto, palavra) + "<br>";
    resultados += "É palíndromo: " + verificarPalindromo(texto);

    document.getElementById("resultados").innerHTML = resultados;
}
