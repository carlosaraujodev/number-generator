// Armazenena os elementos da página em variáveis
const inputQuantity = document.getElementById("quantity")
const inputStart = document.getElementById("start")
const inputEnd = document.getElementById("end")
const cantRepeat = document.getElementById("repeat")
const draw = document.getElementById("draw")
const form = document.querySelector("form")
const numberGenerator = document.getElementById("number-generator")

var results = 0

var animationDelay = .5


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
    results++
    printNumbers()

}

// Função que realiza o sorteio e armazena os numeros sorteados em um Array
function generateNumbers() {
    var quantity = Number(inputQuantity.value)
    var start = Number(inputStart.value)
    var end = Number(inputEnd.value)

    if (quantity == 0) {
        alert("O valor inserido no campo NUMEROS deve ser maior que 0")
    } else if (end <= start) {
        alert("O valor inserido no campo FIM deve ser maior do que o valor inserido em INÍCIO")
    } else if (cantRepeat.checked && quantity > (end - start + 1)) {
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
    }
    return generatedNumbers
}

// Função que imprime os numeros sorteados
function printNumbers() {
    var generatedNumbers = generateNumbers()
    console.log(generatedNumbers)
    try {
        if (generatedNumbers.length > 0) {
            numberGenerator.classList.toggle("hidden")

            var info = document.getElementById("info")

            var printedNumbers = ` <div id="result">
                    <div class="top">
                        <span>Resultado do sorteio</span>
                        <p>${results}º Resultado</p>
                    </div>
                    <div id="generated-numbers">
                        <ul>
                            
                        </ul>
                    </div>
                    <button>
                        Sortear novamente <img src="./assets/icons/Frame.svg" alt="">
                    </button>
        </div>`


            info.insertAdjacentHTML("afterend", printedNumbers)

            const numberList = document.querySelector("#generated-numbers ul")
            console.log(numberList)

            generatedNumbers.forEach(number => {
                var liNumber = document.createElement("li")
                liNumber.textContent = number
                numberList.appendChild(liNumber)

                liNumber.style.animationDelay = `${animationDelay}s`
                animationDelay += .7
            });
        }
        sortAgain()

    } catch (error) {
        console.log("ERRO: Nenhum numero gerado pois condições nao satisfazem")
    }
}

// Função que volta a tela inicial para um novo sorteio
function sortAgain() {
    const printAgain = document.querySelector("#result button")
    animationDelay += .5

    printAgain.style.animationDelay = `${animationDelay}s`
    printAgain.onclick = () => {
        numberGenerator.classList.toggle("hidden")

        document.getElementById("result").remove()

        inputQuantity.value = ""
        inputStart.value = ""
        inputEnd.value = ""

    }

    animationDelay = 0.5

}
