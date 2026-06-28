// =========================
// Lấy phần tử
// =========================

const welcome = document.getElementById("welcome");
const letterPage = document.getElementById("letterPage");
const qrPage = document.getElementById("qrPage");
const cakePage = document.getElementById("cakePage");
const finishPage = document.getElementById("finishPage");

const letterContent = document.getElementById("letterContent");
const typing = document.getElementById("typing");

// =========================
// Mở hộp quà
// =========================

function openGift(){

    document.querySelector(".lid").style.transform =
        "translateY(-70px) rotate(-15deg)";

    setTimeout(()=>{

        welcome.classList.remove("active");
        letterPage.classList.add("active");

    },1000);

}

// =========================
// Nội dung thư
// =========================

const message = `

Chúc mừng sinh nhật em ❤️

Hy vọng hôm nay sẽ là
một ngày thật đặc biệt.

Chúc em luôn vui vẻ,
luôn hạnh phúc,
luôn được yêu thương
và đạt được mọi điều mình mong muốn.


Happy Birthday 🎂

`;

// =========================
// Mở thư
// =========================

function openLetter(){

    letterContent.style.display="block";

    typing.innerHTML="";

    let i=0;

    let timer=setInterval(()=>{

        typing.innerHTML += message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(timer);

        }

    },35);

}

// =========================
// Sang QR
// =========================

function showQR(){

    letterPage.classList.remove("active");

    qrPage.classList.add("active");

}

// =========================
// Sang bánh
// =========================

function showCake(){

    qrPage.classList.remove("active");

    cakePage.classList.add("active");

}

// =========================
// Kết thúc
// =========================

function finish(){

    cakePage.classList.remove("active");

    finishPage.classList.add("active");

    createConfetti();

    createHeart();

}

// =========================
// Pháo giấy
// =========================

function createConfetti(){

    for(let i=0;i<120;i++){

        const item=document.createElement("div");

        item.innerHTML=["🎉","✨","🎊","⭐"][Math.floor(Math.random()*4)];

        item.style.position="fixed";
        item.style.left=Math.random()*100+"vw";
        item.style.top="-40px";
        item.style.fontSize=(18+Math.random()*20)+"px";
        item.style.pointerEvents="none";
        item.style.animation=`fall ${4+Math.random()*3}s linear`;

        document.body.appendChild(item);

        setTimeout(()=>{

            item.remove();

        },7000);

    }

}

// =========================
// Trái tim bay
// =========================

function createHeart(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.bottom="-30px";
        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=(20+Math.random()*18)+"px";
        heart.style.pointerEvents="none";
        heart.style.animation="heart 5s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },5000);

    },300);

}

// =========================
// Animation JS
// =========================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(0) rotate(0);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(720deg);

opacity:0;

}

}

@keyframes heart{

0%{

transform:translateY(0) scale(.8);

opacity:1;

}

100%{

transform:translateY(-110vh) scale(1.5);

opacity:0;

}

}

`;

document.head.appendChild(style);