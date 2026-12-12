function contar() {
    var inicio = document.querySelector('input#inicio').value
    var fim = document.querySelector('input#fim').value
    var passo = document.querySelector('input#passo').value
    var contagem = document.querySelector('p#contagem')

    for (inicio; fim; inicio += passo) {
        contagem.innerHTML = `${inicio}, `
    }
}
