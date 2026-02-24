
const btn=document.getElementById("changeBtn");
const colotText=document.getElementById("colorCode");

btn.addEventListener("click",changeColor);

function changeColor(){
    const randomColor="#" + Math.floor(Math.random()* 16777215).toString(16);

    document.body.style.background=randomColor;

    colotText.textContent="Color" + randomColor;
}