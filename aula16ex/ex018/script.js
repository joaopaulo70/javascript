let dados = []
let finalizado = false
const lista = document.querySelector('#valor')

function adicionar(n) {
    if (n >= 1 && n <= 100 && !dados.includes(n)) /*verifica se não está vazio, se é um número e se está entre 1 e 100*/ {
        const resultAnterior = document.querySelector('div#res p')

        if (resultAnterior) {
            resultAnterior.remove() // Limpa os resultados anteriores ao novo número adicionado
        }

        dados.push(n) // Adiciona o número á lista
        finalizado = false
        const opcao = document.createElement('option')
        opcao.textContent = `Valor ${n} adicionado`

        lista.appendChild(opcao)

    } else {
        alert('Valor inválido ou já encontrado na lista.')
    }

    document.querySelector('input#numero').value = ''
}

function finalizar() {
    if (dados.length === 0) {
        alert('Adicione valores antes de finalizar!') // Verifica se array está vazio
        return
    }

    if (finalizado) return // Finaliza a função para que não seja criado dois blocos de texto iguais, de modo que ao apertar o botão pela segunda vez não aconteça nada
 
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

    finalizado = true
}

function limpar() {
    dados = []
    lista.innerHTML = ''
    finalizado = false

    const resultado = document.querySelector('div#res p')
    if (resultado) /* Limpa os resultados da função finalizar() */ {
        resultado.remove()
    }

    document.querySelector('#numero').value = ''
}
