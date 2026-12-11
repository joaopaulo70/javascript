function carregar() {
    var msg = window.document.getElementById('msg') // Pega a div com o ID 'msg'
    var img = window.document.getElementById('imagem') // Pega a imagem com o ID 'imagem'
    var data = new Date()
    var hora = data.getHours() // Pega a hora atual do sistema
    msg.innerHTML = `Agora são ${hora} horas.` // Configura a mensagem
    if (hora >= 0 && hora < 12) {
        img.src = 'manha.png' 
        document.body.style.background = '#EEC08F'
    } else if (hora >= 12 && hora < 18) {
        img.src = 'tarde.png'
        document.body.style.background = '#9BACB9'
    } else {
        img.src = 'noite.png'
        document.body.style.background = '#070B28'
    }
}
