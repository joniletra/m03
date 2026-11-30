
// Array de objetos
let alunos = [
    { nome: "João", nota: 15 },
    { nome: "Ana", nota: 18 },
    { nome: "Pedro", nota: 12 }
];

// Criar e atualizar a tabela
function mostrarTabela() {
    let div = document.getElementById("tabela");
    div.innerHTML = "";

    let tabela = document.createElement("table");
    tabela.border = "1";

    // Cabeçalho
    let cabecalho = document.createElement("tr");

    for (let titulo of ["Nome", "Nota", "Ações"]) {
        let th = document.createElement("th");
        th.textContent = titulo;
        cabecalho.appendChild(th);
    }

    tabela.appendChild(cabecalho);

    // Criar as linhas
    alunos.forEach((aluno, i) => {
        let linha = document.createElement("tr");

        let nome = document.createElement("td");
        nome.textContent = aluno.nome;

        let nota = document.createElement("td");
        nota.textContent = aluno.nota;

        let acoes = document.createElement("td");

        // Botão para alterar nota
        let editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = function() {
            let novaNota = prompt("Nova nota:", aluno.nota);

            if (novaNota !== null && novaNota.trim() !== "" &&
                !isNaN(Number(novaNota)) &&
                Number(novaNota) >= 0 && Number(novaNota) <= 20) {
                alunos[i].nota = Number(novaNota);
                mostrarTabela();
            }
        };

        // Botão para remover aluno
        let remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.onclick = function() {
            alunos.splice(i, 1);
            mostrarTabela();
        };

        acoes.appendChild(editar);
        acoes.appendChild(remover);

        linha.appendChild(nome);
        linha.appendChild(nota);
        linha.appendChild(acoes);

        tabela.appendChild(linha);
    });

    div.appendChild(tabela);
}

mostrarTabela();
