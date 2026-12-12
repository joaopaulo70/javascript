function gerar() {
    const campoNumero = document.querySelector('#numero')
    const lista = document.querySelector('#tabuada')
    lista.innerHTML = ''

    if (campoNumero.value === '') {
        alert('Por favor, digite um número!')
    }

    const numero = Number(campoNumero.value)

    for (var n = 1; n <= 10; n++) {
        const opcao =document.createElement('option')
        opcao.textContent = `${numero} x ${n} = ${numero * n}`
        lista.appendChild(opcao)
    }
}
