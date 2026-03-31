// Step 2: Computer choice
function getComputerChoice() {
    const random = Math.floor(Math.random() * 3);

    if (random === 0) return "rock";
    if (random === 1) return "paper";
    return "scissors";
}

// Step 3: Human choice
function getHumanChoice() {
    return prompt("Enter rock, paper or scissors:");
}

// Step 4: Scores
let humanScore = 0;
let computerScore = 0;

// Step 5: Play one round
function playRound(humanChoice, computerChoice) {

    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
        return;
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log("You win! " + humanChoice + " beats " + computerChoice);
    } else {
        computerScore++;
        console.log("You lose! " + computerChoice + " beats " + humanChoice);
    }
}

// Step 6: Play full game (5 rounds)
function playGame() {

    humanScore = 0;
    computerScore = 0;

    for (let i = 1; i <= 5; i++) {
        console.log("Round " + i);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log("Final Score:");
    console.log("Human: " + humanScore);
    console.log("Computer: " + computerScore);

    if (humanScore > computerScore) {
        console.log("🎉 You won the game!");
    } else if (humanScore < computerScore) {
        console.log("💻 Computer won the game!");
    } else {
        console.log("🤝 It's a tie game!");
    }
}

// Start the game
playGame();