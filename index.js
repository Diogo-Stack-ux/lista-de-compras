import { criarItemDaLista } from "./scripts/criarItemDaLista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js";
const listaDeCompras = document.getElementById("listaDeCompras");
const botaoAdicionar = document.getElementById("adicionar-item");
let contador = 0;

botaoAdicionar.addEventListener("click", (evento) => {
    evento.preventDefault();
    const itemDalista = criarItemDaLista();
    listaDeCompras.appendChild(itemDalista);
    verificarListaVazia(listaDeCompras);

})

verificarListaVazia(listaDeCompras);