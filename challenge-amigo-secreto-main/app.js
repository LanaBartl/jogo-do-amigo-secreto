let listaAmigos = [];

function adicionarAmigo() {

    if (document.querySelector("input").value == "") {
        alert("Por favor, é preciso digitar o nome do amigo!");
        return;
    }


    let nomeDoAmigo = document.querySelector("input").value
    listaAmigos.push(nomeDoAmigo);

     // Limpa a lista visual
    let lista = document.querySelector("ul");
    lista.innerHTML = "";

    // Adiciona os itens atualizados
    for (let i = 0; i < listaAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = listaAmigos[i];
        lista.appendChild(li);
    }

    // Limpa o campo de input
    input.value = "";
    }

function sortearAmigo() {

if (listaAmigos.length == 0) {
        alert("É preciso adicionar pelo menos um amigo para sortear!");
        return;
    }

    let sortearAleatoriamente = Math.floor(Math.random()* listaAmigos.length);
    let amigoSorteado = listaAmigos[sortearAleatoriamente];

let Resultado = document.getElementById("resultado");
Resultado.innerHTML = `O amigo sorteado é: ${amigoSorteado}`;

}


