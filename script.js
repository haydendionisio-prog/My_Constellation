// =========================
// THE CONSTELLATION
// GITHUB PAGES VERSION
// =========================


document.addEventListener("DOMContentLoaded",()=>{


const PASSWORD = "120731252007_Mavin";


// ELEMENTS

const unlockButton = document.getElementById("unlockButton");
const passwordInput = document.getElementById("password");

const loginScreen = document.getElementById("loginScreen");
const mainContent = document.getElementById("mainContent");

const message = document.getElementById("message");

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

const stars = document.getElementById("stars");




// =========================
// CREATE STARS
// =========================


if(stars){

for(let i = 0; i < 250; i++){

    const star = document.createElement("div");

    star.classList.add("star");


    let size = Math.random()*3+1;


    star.style.width = size+"px";
    star.style.height = size+"px";


    star.style.left =
    Math.random()*100+"%";


    star.style.top =
    Math.random()*100+"%";


    star.style.animationDelay =
    Math.random()*5+"s";


    stars.appendChild(star);

}

}





// =========================
// PASSWORD SYSTEM
// =========================


function unlock(){


if(passwordInput.value === PASSWORD){


if(message){

message.style.color="#8fff9f";

message.innerHTML=
"✨ Welcome Home, My Brightest Constellation.";

}



if(music){

music.volume=0.5;


music.play()
.then(()=>{

if(musicButton){

musicButton.innerHTML="⏸ Pause Music";

}

})

.catch(()=>{

console.log("Music waiting for permission");

});


}





setTimeout(()=>{


if(loginScreen){

loginScreen.style.opacity="0";


setTimeout(()=>{


loginScreen.style.display="none";


if(mainContent){

mainContent.style.display="flex";

}


},1000);


}


},700);





}



else{


if(message){

message.style.color="#ffb6c1";

message.innerHTML=
"Katampo po mahal.. 🥺";

}



passwordInput.value="";



passwordInput.animate(

[
{transform:"translateX(-10px)"},
{transform:"translateX(10px)"},
{transform:"translateX(-10px)"},
{transform:"translateX(0)"}

],

{
duration:400
}

);


}



}





if(unlockButton){

unlockButton.addEventListener("click",unlock);

}



if(passwordInput){

passwordInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

unlock();

}

});

}






// =========================
// MUSIC BUTTON
// =========================


if(musicButton && music){


musicButton.addEventListener("click",()=>{


if(music.paused){


music.play();


musicButton.innerHTML=
"⏸ Pause Music";


}

else{


music.pause();


musicButton.innerHTML=
"🎵 Play Music";


}


});


}






// =========================
// IMAGE ZOOM
// =========================


const poem =
document.getElementById("poem");


let zoom=1;



if(poem){


poem.addEventListener("wheel",(e)=>{


e.preventDefault();



if(e.deltaY < 0){

zoom +=0.1;

}

else{

zoom -=0.1;

}



zoom=Math.max(1,Math.min(3,zoom));



poem.style.transform=
`scale(${zoom})`;



});


}






// =========================
// SHOOTING STARS
// =========================


function shootingStar(){



const meteor =
document.createElement("div");



meteor.className="meteor";



meteor.style.left =
Math.random()*window.innerWidth+"px";



meteor.style.top =
Math.random()*150+"px";



document.body.appendChild(meteor);




meteor.animate(

[

{

transform:
"translate(0,0) rotate(45deg)",

opacity:1

},


{

transform:
"translate(600px,600px) rotate(45deg)",

opacity:0

}


],

{

duration:1800,

easing:"ease-out"

}


);



setTimeout(()=>{

meteor.remove();

},1800);



}




setInterval(shootingStar,2500);



});