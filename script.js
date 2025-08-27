//create function for human choice

function getHumanChoice() {
  let choice = prompt("Choose rock paper or scissors");
  let select = choice.toLowerCase();
  return select;
}

function getCpuChoice() {
  //use an array to get cpu choice
  let options = ["rock", "paper", "scissors"];
  let cpuChoice = options[Math.floor(Math.random() * options.length)];
  return cpuChoice;
}

// create function to determine who wins each round

function playRound(computerSelection, playerSelection) {
  if (playerSelection === computerSelection) {
    return "It's a tie, replay this round";
  } else if (playerSelection === "rock" && computerSelection === "paper") {
    return `You lose! Paper beats Rock`;
  } else if (playerSelection === "rock" && computerSelection === "scissors") {
    return `You win! Rock beats Scissors`;
  } else if (playerSelection === "paper" && computerSelection === "scissors") {
    return `You lose! Scissors beats Paper`;
  } else if (playerSelection === "paper" && computerSelection === "rock") {
    return `You win! Paper beats Rock`;
  } else if (playerSelection === "scissors" && computerSelection === "rock") {
    return `You lose! Rock beats Scissors`;
  } else if (playerSelection === "scissors" && computerSelection === "paper") {
    return `You win! Scissors beats Paper`;
  }f
}

//determine who wins the round and game

function game() {
  let playerScore = 0;
  let cpuScore = 0;
  for (let i = 0; i < 5; i++) {
    const result = playRound(getCpuChoice(), getHumanChoice());
    console.log(result);
    if (result.includes("win")) {
      playerScore++;
      console.log(`Player Score: ${playerScore} CPU Score ${cpuScore}`);
    } else if (result.includes("lose")) {
      cpuScore++;
      console.log(`Player Score: ${playerScore} CPU Score: ${cpuScore}`);
    }
  }

  console.log(
    `Final score Player Score: ${playerScore} CPU Score: ${cpuScore}`
  );
  if (playerScore > cpuScore) {
    console.log("You win the game");
  } else if (playerScore < cpuScore) {
    console.log("you lose the game");
  } else {
    console.log("end in a tie");
  }
}

game();
