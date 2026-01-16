function primeiraLetraMaiuscula (palavra) {
    let primeitaLetra = palavra.charAt(0).toLocaleUpperCase();
    palavra = palavra.split('');
    palavra[0] = primeitaLetra;
    palavra = palavra.join('')
    return palavra;
}


function trocaSilaba (silabasDaPalavra, letraValida, letraParcial) {
    letraParcial = letraParcial.split('');
    for (let index = 0; index < silabasDaPalavra.length; index++) {
        if (silabasDaPalavra[index] == letraValida) {
            letraParcial[index] = (letraValida);
        }
    }
    letraParcial = letraParcial.join('');

    letraParcial = primeiraLetraMaiuscula(letraParcial);

    return letraParcial;
}

export default trocaSilaba;