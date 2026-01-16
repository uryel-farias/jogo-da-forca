function validaPalavraCompleta (silabasDaPalavra, palavra) {
    let validaPalavra = silabasDaPalavra.join("") == palavra;
    return validaPalavra; 
}

export default validaPalavraCompleta;