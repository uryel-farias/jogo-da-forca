function escondeSilaba (arraySilaba) {
    let palavraParcial = []
        for (let index = 1; index < arraySilaba.length; index++) {
            palavraParcial[index] = "_";
    }
    return palavraParcial.join("")
}