let resetbtn = document.querySelector("#resetbutton");
let boxes = document.querySelectorAll(".box");
let winner = document.querySelector(".winner");
let msgcont = document.querySelector("#nav")
let msg = document.querySelector(".winp")
let audio = document.querySelector("#audio")
let turn= true;

const winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],

];

const disableboxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
      })
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    // console.log("this box is created")
    if (turn) {
      box.textContent = "0";
      turn = false;
    
    } else {
      box.textContent = "X"
      turn = true;
    }
    box.disabled = true;
    checkwinner();
  });

},{once:true});
  const showwinner = (win) => {
    msg.textContent = `congratulation you are the winner ${win}`;
    winner.classList.remove("hide");
    msgcont.style.opacity = "1";
    audio.play();
  }
const checkwinner = () => {
  for (let pattern of winpattern) {
   let postva1 =  boxes[pattern[0]].textContent;
   let postva2 =  boxes[pattern[1]].textContent;
    let postva3 = boxes[pattern[2]].textContent;
    if (postva1 !== "" && postva2 != "" && postva3 != "") {
      
        if ( postva1 === postva2 && postva2 == postva3) {
          console.log("Winner")
          boxes[pattern[0]].style.background = "lightgreen";
          boxes[pattern[1]].style.background = "lightgreen";
          boxes[pattern[2]].style.background = "lightgreen";
          
          showwinner(postva1);  
          disableboxes();
        }
      }
      
    }
}
  
  resetbtn.addEventListener("click", () => {
    resetgame();
  })
  
  const resetgame = () => {
    boxes.forEach((box) => {
      box.textContent = "";
      box.style.background = "";
      msgcont.style.opacity = "0";
      msg.textContent= "";
      box.disabled = false;
      audio.pause();
      audio.currentTime = 0;
      
    })
  }
  msgcont.addEventListener("click", () => {
    msg.textContent = "kya dekh raha h 😂😂😂😂😂";
    
    setTimeout(() => {
      msg.textContent = "";
        },  2000)
  }) 