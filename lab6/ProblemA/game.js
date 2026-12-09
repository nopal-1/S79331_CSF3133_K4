let gameStarted = false;        // becomes true after a valid name is entered
let wins = 0, losses = 0, draws = 0;
let results = [];               // store "Win", "Lose" or "Draw" 
const choices = ["rock", "paper", "scissors"];
// Header row of the history table 
const historyHeader = "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

//startGame(): validate the name and start 
function startGame() {
  let name = document.getElementById("playerName").value.trim();
  if (name === "") {
    alert("Please enter your name.");
    return;                      // stop here if the name is empty
  }
  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
  gameStarted = true;            // allow rounds to be played
}

//  getComputerChoice(): random pick from the array 
function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

//  playRound(): play one round 
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }
  let computerChoice = getComputerChoice();
  let outcome;

  // Decide the result
  if (playerChoice === computerChoice) {
    outcome = "Draw";
  } else if ((playerChoice === "rock" && computerChoice === "scissors") ||
             (playerChoice === "scissors" && computerChoice === "paper") ||
             (playerChoice === "paper" && computerChoice === "rock")) {
    outcome = "Win";
  } else {
    outcome = "Lose";
  }

  // Change both images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result and change its colour
  let resultEl = document.getElementById("result");
  if (outcome === "Win") {
    resultEl.innerHTML = "You win!";
    resultEl.style.color = "green";
    wins++;
  } else if (outcome === "Lose") {
    resultEl.innerHTML = "You lose!";
    resultEl.style.color = "red";
    losses++;
  } else {
    resultEl.innerHTML = "It's a draw!";
    resultEl.style.color = "grey";
    draws++;
  }

  // Update the scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a new row to the history table
  results.push(outcome);
  document.getElementById("history").innerHTML +=
    "<tr><td>" + results.length + "</td><td>" + playerChoice +
    "</td><td>" + computerChoice + "</td><td>" + outcome + "</td></tr>";
}

//  showSummary(): count wins with a for loop 
function showSummary() {
  let total = results.length;
  if (total === 0) {
    document.getElementById("summary").innerHTML = "No rounds played yet.";
    return;
  }
  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }
  let percent = Math.round((winCount / total) * 100);   // rounded win percentage
  document.getElementById("summary").innerHTML =
    "You played " + total + " rounds and won " + percent + "%";
}

//  resetGame(): put everything back to the start 
function resetGame() {
  wins = 0; losses = 0; draws = 0;
  results = [];                                          
  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("history").innerHTML = historyHeader;  
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("playerImg").src = "rock.png";
  document.getElementById("computerImg").src = "rock.png";
}
