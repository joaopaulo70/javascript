function contar() {
    var inicio = Number(document.querySelector('input#inicio').value)
    var fim = Number(document.querySelector('input#fim').value)
    var passo = Number(document.querySelector('input#passo').value)
    var contagem = document.querySelector('p#contagem')

    if (!inicio || !fim || inicio > fim) {
        contagem.innerHTML = 'Impossível contar!'
            return
    }

    if (passo == 0 || !passo || passo < 0) {
        alert('Passo inválido! Considerando PASSO 1')
        passo = 1
    }

    contagem.innerHTML = 'Contando: <br>'

    for (inicio; inicio <= fim; inicio += passo) {  
        contagem.innerHTML += ` ${inicio} 👉`
    }
    contagem.innerHTML += ` 🏁`
}
