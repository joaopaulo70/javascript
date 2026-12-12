function verificar() {
    const nasc = document.getElementById('idade')
    const ano_atual = new Date().getFullYear()
    const anoNascimento = Number(nasc.value)
    const idade = ano_atual - anoNascimento
    const res = document.getElementById('res')
    const imagem = document.getElementById('foto')
    const masc = document.getElementById('masc')
    const fem = document.getElementById('fem')

    if (!nasc.value /*verifica se o campo está vazio*/ || !Number.isInteger(anoNascimento) /*rejeita valores não inteiros ou NaN*/ || anoNascimento <= 0 || anoNascimento > ano_atual || idade > 120) {
        alert('[ERRO] Verifique os dados e tente novamente!')
        return // O return encerra a funçao depoisndo alerta
    }

    if (fem.checked) {
        res.textContent = `Detectamos uma Mulher com ${idade} anos`
        if (idade >= 0 && idade < 10) {
            imagem.src = 'imagens/menina-crianca.png'
        } else if (idade < 21) {
            imagem.src = 'imagens/mulher-jovem.png'
        } else if (idade < 50) {
            imagem.src = 'imagens/mulher-meia-idade.png'
        } else {
            imagem.src = 'imagens/mulher-idosa.png'
        }

    }

    if (masc.checked) {
        res.textContent = `Detectamos um Homem com ${idade} anos`
        if (idade >= 0 && idade < 10) {
            imagem.src = 'imagens/menino-crianca.png'
        } else if (idade < 21) {
            imagem.src = 'imagens/homem-jovem.png'
        } else if (idade < 50) {
            imagem.src = 'imagens/homem-meia-idade.png'
        } else {
            imagem.src = 'imagens/homem-idoso.png'
        }
    }

    imagem.style.display = 'block'
}
