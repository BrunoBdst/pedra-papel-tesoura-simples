function rockPaperScissors() {
    const promptQuestion = window.prompt("Pedra, papel ou tesoura?");
    const userChoice = promptQuestion.toLowerCase();

    let computerChoice;
    const randomNumber = Math.floor((Math.random() * 3) + 1);

    switch (randomNumber) {
        case 1: {
            computerChoice = "pedra";
            break;
        }
        case 2: {
            computerChoice = "papel";
            break;
        }
        case 3: {
            computerChoice = "tesoura";
            break;
        }
        default: {
            console.log("[Error] não é pedra, papel ou tesoura");
        }
    }

    if (
        (userChoice === "pedra" && computerChoice === "tesoura") ||
        (userChoice === "papel" && computerChoice === "pedra") ||
        (userChoice === "tesoura" && computerChoice === "papel")
    ) {
        console.log("Parabéns, voçê venceu!");
    } else if (
        (computerChoice === "pedra" && userChoice === "tesoura") ||
        (computerChoice === "papel" && userChoice === "pedra") ||
        (computerChoice === "tesoura" && userChoice === "papel")
    ) {
        console.log("A máquina venceu");
    } else if (userChoice === computerChoice) {
        console.log("Empate");
    } else {
        console.log("Por favor checar o input, valor inválido!")
    }

    const playAgainPrompt = prompt ("Você quer jogar novamente?");
    const playAgain = playAgainPrompt ? playAgainPrompt.toLocaleLowerCase() : "não";

    if(playAgain === "sim") {
        rockPaperScissors();
    } else {
        console.log("Obrigado por jogar😍")
    }
}
rockPaperScissors();