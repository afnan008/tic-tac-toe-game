let moveCount = 0;
let btns = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true;


const wintPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];


const resetGame = () => {
    turnO = true;
    enableBtns();
    msgContainer.classList.add("hide");
};

btns.forEach((box) => {

    box.addEventListener("click", () => {
    if(turnO){
        box.style.color = "darkslateblue";
        box.innerText = "O";
        turnO=false;
} else {
    box.style.color = "red";
    box.innerText = "X";
    turnO = true;
}
    box.disabled=true;
checkWinner();
});
});

const disableBtns = () => {
for( let btn of btns ){
    btn.disabled = true ; 
}
};

const enableBtns = () => {
for( let btn of btns ){
    btn.disabled = false ; 
    btn.innerText = "";
}
};

const showWinner = (winner) => {
msg.innerText = `congratulations, winner is ${winner}`;
msgContainer.classList.remove("hide");
disableBtns();
};

const checkWinner = () => {
    for(let pattern of wintPatterns) {
        let pos1Val = btns[pattern[0]].innerText;
        let pos2Val = btns[pattern[1]].innerText;
        let pos3Val = btns[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val===pos2Val&&pos2Val===pos3Val) {
                console.log("winner" , pos1Val);
                showWinner(pos1Val);
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
