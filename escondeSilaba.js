function escondeSilaba (arraySilaba) {
    let arrayTeste = arraySilaba;
    for (let index = 1; index < arraySilaba.length; index++) {
        arrayTeste[index] = "_";
    }
    return arrayTeste.join("")
}

export default escondeSilaba;