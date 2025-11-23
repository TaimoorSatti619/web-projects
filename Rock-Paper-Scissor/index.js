let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user_score");
const compScorepara = document.querySelector("#comp_score");






// draw game
const drawGame = () => {
    console.log("Game is Draw");
    msg.innerText = "Game is Draw. Play again";
    msg.style.backgroundColor = "yellow";

};



const genCompChoice = () =>{
    const options = ["rock","paper","scissors"]; 
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};



const showWinner = (user,userChoice,compChoice) => {
    if(user){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice} `;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorepara.innerText = compScore;
        msg.innerText = `You lose. ${compChoice} beats you ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};




const playGame = (userChoice) => {
    console.log("User choice = ",userChoice);
    const compChoice = genCompChoice();
    console.log("Comp choice = ",compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let user = true;
        if(userChoice === "rock"){
            // paper , scissors
            user = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // rock , scissors
            user = compChoice === "scissors" ? false : true;
        }
        else{
            // rock , paper
            user = compChoice === "rock" ? false : true;
        }
        showWinner(user,userChoice,compChoice);
    }
};






choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("id");
        // console.log("choice was clicked",userChoice);
        playGame(userChoice);
    });
});
