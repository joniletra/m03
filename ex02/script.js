
// Pedir a nota ao utilizador
let entrada = prompt("Introduz uma nota de 0 a 20:");
let nota = Number(entrada);

// Verificar e classificar a nota
if (entrada === null || entrada.trim() === "" || isNaN(nota) || nota < 0 || nota > 20) {
    console.log("Nota inválida!");
}
else if (nota < 10) {
    console.log("Estás reprovado,estuda mais");
}
else if (nota < 14) {
    console.log("Nota: Suficiente");
}
else if (nota < 18) {
    console.log("Nota: Bom");
}
else {
    console.log("Nota: Muito Bom");
}
