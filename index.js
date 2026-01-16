import entradaDoUsuario from 'readline-sync';
import listaDeFrutas from './dados.js';
import escondeSilaba from './escondeSilaba.js';
import validaLetra from './validaLetra.js'
import trocaSilaba from './trocaSilaba.js';
import validaPalavraCompleta from './validaPalavraCompleta.js';
import escolhePalabra from './EscolhePalavra.js';


let palavraOriginal = escolhePalabra(listaDeFrutas);

let palavraCopia = [...palavraOriginal] 
palavraCopia = escondeSilaba(palavraCopia);
let tentativas = 2;
let letra = "";
let palavraCompleta = false;

console.log(`\n------------JOGO DA FORCA------------\n`);

console.log(`Nome da fruta com ${palavraOriginal.length} letras: `);

while (!palavraCompleta) {
    console.log(`Fruta: ${palavraCopia}`)
    letra = entradaDoUsuario.question("Digite uma letra: ")
    let letraValida = validaLetra(letra, palavraCopia);

    if (palavraOriginal.includes(letraValida)) {
        palavraCopia = trocaSilaba(palavraOriginal, letraValida, palavraCopia);
        palavraCompleta = validaPalavraCompleta(palavraOriginal, palavraCopia);

    } else if (tentativas > 0){
        --tentativas;
        console.log(`OPÇÃO ERRADA! Você ainda tem ${tentativas} chance(s)!`)
    }

    if (tentativas == 0) {
        console.log(`\n------------VOCÊ PERDEU------------\n`)
        break;
    }

    if (palavraCompleta) {
        palavraCopia = trocaSilaba(palavraOriginal, letraValida, palavraCopia);
        console.log(`\nFruta: ${palavraCopia}`)
        console.log(`\n------------VOCÊ VENCEU------------\n`)
        break;
    }

}

console.log(`\n------------FIM DE JOGO------------\n`)


