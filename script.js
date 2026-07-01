// ======================
// PASSCODE
// ======================

const correctCode = "0106";
let enteredCode = "";

// ======================
// SAFE SCREEN SWITCH SYSTEM
// ======================

function showScreen(id){

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// ======================
// LIVE CLOCK
// ======================

function updateClock(){

    const now = new Date();

    document.getElementById("time").innerHTML =
        now.toLocaleTimeString([],{
            hour:'2-digit',
            minute:'2-digit'
        });

    document.getElementById("date").innerHTML =
        now.toLocaleDateString([],{
            weekday:'long',
            month:'long',
            day:'numeric'
        });

}

setInterval(updateClock,1000);
updateClock();

// ======================
// PASSCODE BUTTONS
// ======================

function press(num){

    if(enteredCode.length >= 4) return;

    enteredCode += num;

    updateDots();

}

function clearCode(){

    enteredCode = enteredCode.slice(0,-1);

    updateDots();

}

function updateDots(){

    const dots = document.querySelectorAll("#dots span");

    dots.forEach((dot,index)=>{

        if(index < enteredCode.length){
            dot.classList.add("active");
        }else{
            dot.classList.remove("active");
        }

    });

}

function checkCode(){

    if(enteredCode === correctCode){

        showLoading();

    }else{

        alert("Wrong Passcode ❤️");

        enteredCode = "";

        updateDots();

    }

}

// ======================
// LOADING SCREEN
// ======================

function showLoading(){

    showScreen("loadingScreen");

    let width = 0;

    const progress = document.getElementById("progress");

    const loading = setInterval(()=>{

        width++;

        progress.style.width = width + "%";

        if(width >= 100){

            clearInterval(loading);

            showScreen("welcomeScreen");

        }

    },30);
}

// ======================
// WELCOME -> ALBUM
// ======================

function goAlbum(){
    showScreen("albumScreen");
}

// ======================
// ALBUM -> TIMELINE
// ======================

function goTimeline(){
    showScreen("timelineScreen");
}

// ======================
// TIMELINE -> LETTER
// ======================

function goLetter(){
    showScreen("letterScreen");
}

// ======================
// LETTER ANIMATION
// ======================

function openLetter(){

    document.getElementById("letter").classList.toggle("open");

    startTyping();

}

// ======================
// FLOATING HEARTS
// ======================

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(createHeart,500);

// ======================
// START ON LOCK SCREEN
// ======================

document.addEventListener("DOMContentLoaded", ()=>{

    showScreen("lockScreen");

});
let musicStarted = false;

function toggleMusic(){

    const music = document.getElementById("bgMusic");

    if(music.paused){
        music.play();
        musicStarted = true;
        document.getElementById("musicBtn").innerText = "⏸ Pause";
    } else {
        music.pause();
        document.getElementById("musicBtn").innerText = "🎵 Music";
    }
}
const letterMessage = 
`My love ❤️

Happy 1st Monthsary.

Thank you for a memorable bond with you,
thank you for loving me just the way you are.

Salamat kasi ikaw yung laging nandyan
para sa mga problema ko.

I hope you're doing fine and healthy,
and I hope hindi magbago pagtingin mo sakin.

Yun lang.

I love you ❤️`;

let i = 0;
let typingStarted = false;

function startTyping(){

    if(typingStarted) return;

    typingStarted = true;

    const text = document.getElementById("typedText");

    text.innerHTML = "";

    let interval = setInterval(()=>{

        text.innerHTML += letterMessage[i];
        i++;

        if(i >= letterMessage.length){
            clearInterval(interval);
        }

    },40);
}
function goGift(){
    showScreen("giftScreen");
}

function goGift(){
    showScreen("giftScreen");
}

function openGift(){

    const msg = document.getElementById("giftMessage");
    msg.innerHTML = "💖 I love you so much ❤️";

    createHeartsBurst();

    // 👉 THIS IS WHERE IT GOES
    setTimeout(()=>{
        goFinal();
    },2000);

}
function createHeartsBurst(){

    for(let i = 0; i < 20; i++){

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = "20px";
        heart.style.animation = "float 3s linear forwards";

        document.body.appendChild(heart);

        setTimeout(()=> heart.remove(), 3000);
    }
}
function goFinal(){
    showScreen("finalScreen");
    startFireworks();
    startFinalText();
    document.getElementById("bgMusic").volume = 0.7;
}

function startFireworks(){

    setInterval(()=>{

        const firework = document.createElement("div");

        const symbols = ["✨", "🎆", "💖", "✨💫"];
        firework.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

        firework.className = "firework";

        firework.style.left = Math.random() * 100 + "vw";
        firework.style.top = "100vh";
        firework.style.fontSize = (20 + Math.random() * 40) + "px";
        firework.style.animationDuration = (1 + Math.random()) + "s";

        document.body.appendChild(firework);

        setTimeout(()=> firework.remove(), 2000);

    },200);

}
function startFinalText(){

    const text =
`Happy 1st Monthsary ❤️

Thank you for being my peace,
my happiness, and my favorite person.

No matter what happens,
I’ll always choose you. 💖`;

    const container = document.querySelector("#finalScreen p");
    container.innerHTML = "";

    let i = 0;

    let typing = setInterval(()=>{

        container.innerHTML += text[i];
        i++;

        if(i >= text.length){
            clearInterval(typing);
        }

    },40);

}