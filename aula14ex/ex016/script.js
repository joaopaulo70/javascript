function contar() {
    const inicioTexto = document.querySelector('input#inicio').value.trim()
    const fimTexto = document.querySelector('input#fim').value.trim()
    const passoTexto = document.querySelector('input#passo').value.trim()
    const contagem = document.querySelector('div#contagem')

    if (inicioTexto === '' || fimTexto === '') {
        // Verifica se os inputs estão vazios
        contagem.innerHTML = 'Impossível contar!'
        return
    }

    let inicio = Number(inicioTexto)
    const fim = Number(fimTexto)
    let passo = Number(passoTexto)
    // Formata os números para o tipo Number()

    if (!Number.isFinite(passo) || passo <= 0) {
        // Verifica se passo é um número finito e não é um NaN, ou se é negativo
        alert('Passo inválido! Considerando PASSO 1')
        passo = 1
    }

    contagem.innerHTML = 'Contando: <br>'

    if (inicio <= fim) {
        // Contagem Crescente
        for (; inicio <= fim; inicio += passo) {  
            contagem.innerHTML += ` ${inicio} 👉`
        }
    } else {
        // Contagem Regressiva
        for (; inicio >= fim; inicio -= passo) {
            contagem.innerHTML += ` ${inicio} 👉`
        }
    }
    contagem.innerHTML += ` 🏁`
}
