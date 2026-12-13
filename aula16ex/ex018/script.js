let dados = []
let resultado = null
const lista = document.querySelector('#valor')
const caixa = document.querySelector('input#numero')

function adicionar(n) {
    if (n >= 1 && n <= 100 && !dados.includes(n)) /* Aceita números únicos entre 1 e 100. */ {

        if (resultado) {
            resultado.remove() // Limpa os resultados anteriores ao novo número adicionado
            resultado = null
        }

        dados.push(n) // Adiciona o número á lista
        const opcao = document.createElement('option')
        opcao.textContent = `Valor ${n} adicionado`

        lista.appendChild(opcao)

    } else {
        alert('Valor inválido ou já encontrado na lista.')
    }

    caixa.value = '' // Limpa a caixa do input
    caixa.focus()
}

function finalizar() {
    if (dados.length === 0) {
        alert('Adicione valores antes de finalizar!') // Verifica se array está vazio
        return
    }

    if (resultado) return // Finaliza a função para que não seja criado dois blocos de texto iguais, de modo que ao apertar o botão pela segunda vez não aconteça nada
 
    const total = dados.length
    const maior = Math.max(...dados)
    const menor = Math.min(...dados)
    const soma = dados.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)
    const media = soma / total

    resultado = document.createElement('p')
    resultado.innerHTML = [
        `Ao todo, temos ${total} números cadastrados.`,
        `O maior valor informado foi ${maior}.`,
        `O menor valor informado foi ${menor}.`,
        `Somando todos os valores, temos ${soma}.`,
        `A média dos valores digitados é ${media.toFixed(2)}.`
    ].join('<br>')
    document.querySelector('div#res').appendChild(resultado)

}

function limpar() {
    dados = [] // Limpa o array
    lista.innerHTML = '' // Limpa a lista select
    caixa.value = '' // Limpa a caixa do input

    if (resultado) /* Limpa os resultados da função finalizar() */ {
        resultado.remove()
        resultado = null
    }
}
