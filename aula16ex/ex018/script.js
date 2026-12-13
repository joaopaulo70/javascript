let dados = []
function adicionar(n) {
    if (n >= 1 && n <= 100 && !dados.includes(n)) {
        const resultAnterior = document.querySelector('div#res p')

        if (resultAnterior) {
            resultAnterior.remove()
        }

        dados.push(n)
        const opcao = document.createElement('option')
        opcao.textContent = `Valor ${n} adicionado`
        lista = document.querySelector('#valor')
        lista.appendChild(opcao)

    } else {
        alert('Valor inválido ou já encontrado na lista.')
    }

    document.querySelector('input#numero').value = ''
}

function finalizar() {
    if (dados.length === 0) {
        alert('Adicione valores antes de finalizar!')
        return
    }

    const total = dados.length
    const maior = Math.max(...dados)
    const menor = Math.min(...dados)
    const soma = dados.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)
    const media = soma / total

    const result = document.createElement('p')
    result.innerHTML = `Ao todo, temos ${total} números cadastrados.<br>`
    result.innerHTML += `O maior valor informado foi ${maior}.<br>`
    result.innerHTML += `O menor valor informado foi ${menor}.<br>`
    result.innerHTML += `Somando todos os valores, temos ${soma}.<br>`
    result.innerHTML += `A média dos valores digitados é ${media.toFixed(2)}.`
    document.querySelector('div#res').appendChild(result)
}
