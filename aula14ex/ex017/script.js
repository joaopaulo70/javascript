function gerar() {
    const campoNumero = document.querySelector('#numero')
    const lista = document.querySelector('#tabuada')
    const numero = campoNumero.valueAsNumber

    if (!Number.isFinite(numero)) {
        alert('Por favor, digite um número!')
        return
    }

    lista.replaceChildren()

    for (let n = 1; n <= 10; n++) {
        const opcao = document.createElement('option')
        opcao.textContent = `${numero} x ${n} = ${numero * n}`
        lista.appendChild(opcao)
    }
}
