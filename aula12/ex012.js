var agora = new Date()
var hora = agora.getHours()
console.log(`Agora são exatamentre ${hora} horas.`)
if (hora >= 6 && hora < 12) {
    console.log('Bom Dia!')
} else if (hora < 18 && hora >= 12) {
    console.log('Boa Tarde!')
} else if (hora >= 18 && hora != 0){
    console.log('Boa Noite!')
} else {
    console.log('Boa Madrugada!')
}
