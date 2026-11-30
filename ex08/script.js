
// Coleção de produtos
const produtos = [
    { name: "Portátil", price: 800, category: "Informática", available: true },
    { name: "Rato", price: 25, category: "Acessórios", available: true },
    { name: "Teclado", price: 50, category: "Acessórios", available: false },
    { name: "Monitor", price: 200, category: "Informática", available: true },
    { name: "Auscultadores", price: 70, category: "Acessórios", available: false }
];

// Pesquisar, filtrar e ordenar
function mostrarProdutos() {
    let pesquisa = document.getElementById("pesquisa").value.toLowerCase();
    let categoria = document.getElementById("categoria").value;
    let disponibilidade = document.getElementById("disponibilidade").value;
    let preco = document.getElementById("preco").value;
    let ordem = document.getElementById("ordem").value;

    // Copiar a lista original
    let lista = [...produtos];

    // Pesquisa por nome
    lista = lista.filter(p => p.name.toLowerCase().includes(pesquisa));

    // Filtrar categoria
    if (categoria !== "") {
        lista = lista.filter(p => p.category === categoria);
    }

    // Filtrar disponibilidade
    if (disponibilidade !== "") {
        lista = lista.filter(p => String(p.available) === disponibilidade);
    }

    // Filtrar preço máximo
    if (preco !== "") {
        lista = lista.filter(p => p.price <= Number(preco));
    }

    // Ordenar produtos
    if (ordem === "precoCrescente") {
        lista.sort((a, b) => a.price - b.price);
    }
    else if (ordem === "precoDecrescente") {
        lista.sort((a, b) => b.price - a.price);
    }
    else if (ordem === "nomeCrescente") {
        lista.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (ordem === "nomeDecrescente") {
        lista.sort((a, b) => b.name.localeCompare(a.name));
    }

    // Apresentar os resultados
    let resultado = "";

    for (let p of lista) {
        resultado += p.name + " - " + p.price + "€ - " +
            p.category + " - " +
            (p.available ? "Disponível" : "Indisponível") + "\n";
    }

    if (lista.length === 0) {
        resultado = "Nenhum produto encontrado.";
    }

    document.getElementById("resultados").style.whiteSpace = "pre-line";
    document.getElementById("resultados").textContent = resultado;
}

// Mostrar todos os produtos ao abrir a página
mostrarProdutos();
