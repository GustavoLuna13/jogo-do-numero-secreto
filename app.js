//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Jogo do número secreto";

//let paragrafo = document.querySelector("p");
//paragrafo.innerHTML = "Escolha um número entre 1 e 10";

//a lista começa vazia e deve vir antes da função para não gerar erro
let listaDeNumerosSorteados = [];
let numeroMax = 5000;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
let textoEscolha = `Escolha um número entre 1 e ${numeroMax}`;

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate:1.2});
}

function exibirMensagemInicial () {
    exibirTextoNaTela ("h1", "Jogo do número secreto!");
    exibirTextoNaTela ("p", textoEscolha);
}

exibirMensagemInicial ();

function verificarChute() {
    let chute = document.querySelector("input").value;
    if (chute == numeroSecreto){
        let palavraTentativas = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativa = `Você adivinhou o número secreto (${numeroSecreto}) com ${tentativas} ${palavraTentativas}`;
        exibirTextoNaTela ("h1", "Acertou!");
        exibirTextoNaTela ("p", mensagemTentativa);
        document.getElementById("reiniciar").removeAttribute("disabled");
        document.getElementById("chutar").setAttribute("disabled", true);
    } else if (chute > numeroSecreto){
        let palavraMenor = `O número é menor que ${chute}`;
        exibirTextoNaTela ("h1", palavraMenor);
        exibirTextoNaTela ("p", "Tente novamente");
    } else if (chute < numeroSecreto) {
        let palavraMaior = `O número é maior que ${chute}`;
        exibirTextoNaTela ("h1", palavraMaior);
        exibirTextoNaTela ("p", "Tente novamente");
    } 
    tentativas++;
    limparCampo();
}

function gerarNumeroAleatorio () {
    let numeroEscolhido = parseInt(Math.random () * numeroMax + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroMax) {
        // limpa a quantidade de elementos na lista
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio ();
    } else {
        // o push serve para adicionar um elemento a lista, o return deve vir depois para não causar erro
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log (listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo () {
    chute = document.querySelector("input");
    chute.value = "";
}

function reiniciarJogo () {
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    exibirMensagemInicial ();
    limparCampo ()
    document.getElementById("reiniciar").setAttribute("disabled", true);
    document.getElementById("chutar").removeAttribute("disabled");
}