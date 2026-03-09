// Armazenena os elementos da página em variáveis
var inputQuantity = document.getElementById("quantity")
var inputStart = document.getElementById("start")
var inputEnd = document.getElementById("end")
var cantRepeat = document.getElementById("repeat")
var draw = document.getElementById("draw")
var form = document.querySelector("form")

// Função que faz os inputs aceitarem apenas números
function onlyNumbers(field) {
    field.oninput = () => {
        var number = field.value.replace(/\D/g, "")
        field.value = Number(number)
    }
}
onlyNumbers(inputQuantity)
onlyNumbers(inputStart)
onlyNumbers(inputEnd)

form.onsubmit = (event) => {
    event.preventDefault()
    generateNumbers()
}


function generateNumbers() {
    var quantity = Number(inputQuantity.value)
    var start = Number(inputStart.value)
    var end = Number(inputEnd.value)

    if (quantity == 0) {
        alert("O valor inserido no campo NUMEROS deve ser maior que 0")
    } if (end <= start) {
        alert("O valor inserido no campo FIM deve ser maior do que o valor inserido em INÍCIO")
    } if (cantRepeat.checked && quantity > (end - start + 1)) {
        alert("Quantidade solicitada é maior que o intervalo disponível")
    } else {
        var generatedNumbers = []
        while (generatedNumbers.length < quantity) {
            var generatedNumber = Math.floor(Math.random() * (end - start + 1) + start)
            if (cantRepeat.checked) {
                if (!generatedNumbers.includes(generatedNumber)) {
                    generatedNumbers.push(generatedNumber)
                }
            } else {
                generatedNumbers.push(generatedNumber)
            }

        }
        console.log(generatedNumbers)
    }
}

