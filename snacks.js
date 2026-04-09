// ex 1
function somma(a, b) { return a + b }
const sommaAnonima = function (a, b) { return a + b }
const sommaArrow = (a, b) => a + b
console.log(somma(4, 5));
console.log(sommaAnonima(4, 5));
console.log(sommaArrow(4, 5));


//ex 2
const quadrato = nr => nr * nr
console.log(quadrato(5));


//ex 3
function eseguiOperazione(a, b, operazione) {
    return operazione(a, b)
}
console.log(eseguiOperazione(4, 5, sommaArrow));


//ex 4
function creaTimer(ms) {
    return () => {
        setTimeout(() => {
            console.log("Tempo scaduto!")
        }, ms)
    }
}
const tmp = creaTimer(1000)
//tmp()


//ex 5
function stampaOgniSecondo(messaggio) {
    setInterval(() => {
        console.log(messaggio)
    }, 1000)
}
//stampaOgniSecondo("hello")


//ex 6
function creaContatoreAutomatico(ms) {
    let contatore = 0
    return () => {
        setInterval(() => {
            contatore++
            console.log(contatore)
        }, ms)
    }
}
const counter = creaContatoreAutomatico(1000)
//counter()


//ex 7
function eseguiEferma(messaggio, tempoAvvio, tempoStop) {
    const id = setInterval(() => {
        console.log(messaggio)
    }, tempoAvvio)
    setTimeout(() => {
        clearInterval(id)
    }, tempoStop)
}
//eseguiEferma("messaggio", 1000, 10000)


//ex 8
function contoAllaRovescia(n) {
    const id = setInterval(() => {
        console.log(n)
        n--
    }, 1000)
    setTimeout(() => {
        console.log("Tempo scaduto!")
        clearInterval(id)
    }, (n + 1) * 1000)
}
//contoAllaRovescia(6)






