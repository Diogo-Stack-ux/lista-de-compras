function verificarListaVazia() {
    const mensagemListaVazia = document.getElementById("mensagemListaVazia");
    // count how many <li> elements are currently in the list
    const totalItens = listaDeCompras.querySelectorAll("li").length;

    if (totalItens === 0) {
        mensagemListaVazia.style.display = "block";
        mensagemListaVazia.style.backgroundColor = "white";
    } else {
        mensagemListaVazia.style.display = "none";
    }
}

export default verificarListaVazia;