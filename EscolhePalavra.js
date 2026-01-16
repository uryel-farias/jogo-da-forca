import palavraSilabas from "./palavraSilabas.js";

function escolhePalabra(listaDeFrutas) {
    const palavraEscolhida = listaDeFrutas[Math.floor(Math.random() * listaDeFrutas.length)];
    const silabasDaPalavra = palavraSilabas(palavraEscolhida); 
    return silabasDaPalavra;
}

export default escolhePalabra;