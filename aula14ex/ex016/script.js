function contar() {
    var inicio = document.querySelector('input#inicio')
    var fim = document.querySelector('input#fim')
    var passo = document.querySelector('input#passo')
    var contagem = document.querySelector('p#contagem')

    for (inicio.value; fim.value; inicio.value += passo.value) {
        contagem.innerHTML = `${inicio.value}, `
    }
}
