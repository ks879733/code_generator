let code = document.getElementById("keyboard");

code.addEventListener('keyup', (event) => {
    let ans = document.getElementById("ans");
    ans.innerText = event.keyCode;
    ans.style.fontSize = "22px";
    ans.style.color = "red";

    let text = document.getElementById("key-text");
    text.innerText = event.key;
    text.style.fontSize = "22px";
    text.style.color = "green";
});

let chnagingColor = document.getElementById("change-theme");
let dark = false;
function toggle() {
  if(dark === false) {
    document.body.style.backgroundColor = "black";
    let ans = document.getElementById("ans");
    ans.style.color = "white";
    let text = document.getElementById("key-text");
    text.style.color = "#cc6000";
    let keypressed = document.getElementById("key-pressed");
    keypressed.style.color = "darkblue";
    keypressed.style.fontSize = "22px"
    let containner = document.querySelector(".container");
    containner.style.backgroundColor = "#ff8c00";
    dark = true;
  }
  else{
    document.body.style.backgroundColor = "white";
    let ans1 = document.getElementById("ans");
    ans1.style.color = "black";
    let containner1 = document.querySelector(".container");
    containner1.style.backgroundColor = "#FFE5CC";
    dark = false;
  }
}