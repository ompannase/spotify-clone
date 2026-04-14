console.log("lets start javascript")

let currentSong = new Audio();

let songs = [
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
];

let currentIndex = 0;


// 🎵 PLAY MUSIC FUNCTION (GLOBAL)
const playMusic = (track) => {
    currentSong.src = track;
    currentSong.play();

    document.querySelector(".songinfo").innerHTML =
        `Song: ${track.split("/").pop()}`;
};


// ▶️ INITIAL PLAY
playMusic(songs[currentIndex]);


// ▶️ PLAY / PAUSE BUTTON
let button = document.querySelector(".songbuttons").children[1];

button.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play();
        button.src = "pause.svg";
    } else {
        currentSong.pause();
        button.src = "play.svg";
    }
});


// ⏭ NEXT BUTTON
let nextbutton = document.querySelector(".songbuttons").children[2];

nextbutton.addEventListener("click", () => {
    if (currentIndex < songs.length - 1) {
        currentIndex++;
        playMusic(songs[currentIndex]);
        button.src = "pause.svg";
    }
});


// ⏮ PREVIOUS BUTTON
let previousbutton = document.querySelector(".songbuttons").children[0];

previousbutton.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        playMusic(songs[currentIndex]);
        button.src = "pause.svg";
    }
});


// 🔁 AUTO NEXT WHEN SONG ENDS
currentSong.addEventListener("ended", () => {
    if (currentIndex < songs.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    playMusic(songs[currentIndex]);
});


// ⏱ TIME FORMAT FUNCTION
function secondsToMinutesSeconds(seconds) {
    let min = Math.floor(seconds / 60);
    let ss = Math.floor(seconds % 60);

    min = String(min).padStart(2, "0");
    ss = String(ss).padStart(2, "0");

    return `${min}:${ss}`;
}


// ⏱ UPDATE TIME + SEEKBAR
currentSong.addEventListener("timeupdate", () => {
    if (isNaN(currentSong.duration)) return;

    let percent = (currentSong.currentTime / currentSong.duration) * 100;

    document.querySelector(".circle").style.left = percent + "%";

    document.querySelector(".songtime").innerHTML =
        `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;
});


// 🎯 CLICK ON SEEKBAR
document.querySelector(".seekbar").addEventListener("click", (e) => {
    if (isNaN(currentSong.duration)) return;

    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;

    document.querySelector(".circle").style.left = percent + "%";

    currentSong.currentTime = (currentSong.duration * percent) / 100;
});