let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset_btn");
let newGameBtn = document.querySelector("#new_btn");
let message = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turn = true;
let cnt = 0;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turn){
            box.innerText = "O";
            turn = false;
            cnt++;
            box.style.color = "blue";
        }
        else{
            box.innerText = "X";
            turn = true;   
            cnt++;         
        }
        box.disabled = true;

        checkWinner();
    });
});


// enable boxes function
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};
// disable boxes function
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

// reset game function
const resetGame = () => {
    turn = true;
    enableBoxes();
    message.classList.add("hide");
};

// show winner function
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    message.classList.remove("hide");
    disableBoxes();
};


const showDraw = () => {
    msg.innerText = "Game Draw Start new Game";
    message.classList.remove("hide");
    disableBoxes();
};

// check winner function
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
            }
        }
        if(cnt === 9){
            showDraw();
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);