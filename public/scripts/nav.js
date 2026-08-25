const heroVid = document.getElementById("hero-vid");
const playPauseBtn = document.getElementById("play-pause-btn");
const icon = document.getElementById("play-pause-icon");

playPauseBtn.addEventListener("click", () => {
    heroVid.paused ? heroVid.play() : heroVid.pause();  
    })
    heroVid.addEventListener("play", ()=>{
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
    });
    heroVid.addEventListener('pause', ()=>{
        icon.classList.remove("fa-pause");
        icon.classList.add("fa-play");
    });

    