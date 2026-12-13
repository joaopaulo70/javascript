var dados = []
function adicionar(n) {
    if (n >= 1 && n <= 100 && !dados.includes(n)) {
        dados.push(n)
        const opcao = document.createElement('option')
        opcao.textContent = `Valor ${n} adicionado`
        lista = document.querySelector('#valor')
        lista.appendChild(opcao)
    } else {
        alert('Valor inválido ou já encontrado na lista.')
    }
}
