
// Lista de produtos disponíveis
const produtos = [
    { id: 1, nome: "Rato", preco: 20 },
    { id: 2, nome: "Teclado", preco: 50 },
    { id: 3, nome: "Monitor", preco: 150 }
];

// Carrinho de compras
let carrinho = [];

// Mostrar os produtos disponíveis
function mostrarProdutos() {
    let texto = "";

    for (let p of produtos) {
        texto += p.nome + " - " + p.preco + "€ " +
            "<button onclick='adicionar(" + p.id + ")'>Adicionar</button><br><br>";
    }

    document.getElementById("produtos").innerHTML = texto;
}

// Adicionar produto ao carrinho
function adicionar(id) {
    let produto = produtos.find(p => p.id === id);
    let existente = carrinho.find(p => p.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1
        });
    }

    mostrarCarrinho();
}

// Remover produto do carrinho
function remover(id) {
    carrinho = carrinho.filter(p => p.id !== id);
    mostrarCarrinho();
}

// Alterar a quantidade
function alterarQuantidade(id, quantidade) {
    let produto = carrinho.find(p => p.id === id);

    if (produto && Number(quantidade) >= 1 &&
        Number.isInteger(Number(quantidade))) {
        produto.quantidade = Number(quantidade);
    }

    mostrarCarrinho();
}

// Mostrar o carrinho e calcular totais
function mostrarCarrinho() {
    let texto = "";
    let total = 0;
    let quantidadeTotal = 0;

    for (let p of carrinho) {
        texto += p.nome + " - " + p.preco + "€ x " +
            "<input type='number' min='1' value='" + p.quantidade +
            "' onchange='alterarQuantidade(" + p.id + ", this.value)'>" +
            " <button onclick='remover(" + p.id + ")'>Remover</button><br><br>";

        total += p.preco * p.quantidade;
        quantidadeTotal += p.quantidade;
    }

    if (carrinho.length === 0) {
        texto = "O carrinho está vazio.";
    }

    document.getElementById("carrinho").innerHTML = texto;
    document.getElementById("quantidade").textContent =
        "Quantidade total: " + quantidadeTotal;

    document.getElementById("total").textContent =
        "Preço total: " + total + "€";
}

// Mostrar os dados ao abrir a página
mostrarProdutos();
mostrarCarrinho();
