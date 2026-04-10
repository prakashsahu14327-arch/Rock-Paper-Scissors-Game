let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const gencompChoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor(Math.random() *3);
    return options[randIdx];
};

const drawGame = (userChoice, compChoice) => {
    msg.innerText = `You & Computer Both Choose ${userChoice}. Game Draw`;
    msg.style.backgroundColor = "#081b31"

};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win The Match. Your ${userChoice} Beats ${compChoice}`;
        msg.style.backgroundColor = "green"

    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose, Try Again. ${compChoice} Beats Your ${userChoice}`;
        msg.style.backgroundColor = "red"

    }
}

const playGame = (userchoice) => {
    const compChoice = gencompChoice();

    if (userchoice === compChoice) {
        drawGame(userchoice,compChoice);
    } else {
        let userWin = true;
        if (userchoice === "rock") {
            userWin = compChoice ==="paper" ? false : true;

        } else if (userchoice === "paper") {
            userWin = compChoice === "rock" ? true : false ;

        }else if (userchoice === "scissors") {
            userWin = compChoice === "rock" ? false : true ;
        }
        showWinner(userWin, userchoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});