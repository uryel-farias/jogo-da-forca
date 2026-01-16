import entradaDoUsuario from 'readline-sync';

function validaLetraRepetida (letra) {
    let validacao = false;
}

function validaLetra(letra, palavraParcial) {
    let validacao = false;
    let letraValida = letra;
    const alfabeto = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let chutesDoJogador = "";

    if(alfabeto.includes(letra) && letra.length == 1) {
        letraValida = letra;
        // if (chutesDoJogador.includes(letra)) {
        //           console.log(`Letra Repetida, por favor digite outra letra.`);  
        //         } else {
        //             chutesDoJogador += letra;
        //             letraValida = letra;
        //             validacao = true;
        //         }
    } else {
        while (!validacao) {
            console.log(`Por favor, digite uma letra válida.`);
            console.log(`\nFruta: ${palavraParcial}`)
            
            letra = entradaDoUsuario.question("Digite uma letra: ")
            if (alfabeto.includes(letra) && letra.length == 1) {
                    letraValida = letra;
                    validacao = true;
                
            }
            
        }
    }
    return letraValida;

}

export default validaLetra;