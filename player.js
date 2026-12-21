
// ====================================
// OUR DATE — MUSIC PLAYER
// ====================================

// СЮДА МОЖНО ДОБАВЛЯТЬ ДРУГИЕ ПЕСНИ

const playlist = [
    {
        title: "BIR ADAM",
        artist: "TURAR (feat.B'NDA)",
        src: "music/song.mp3",
        cover: "images/her-photo.jpg"
    }

    // Пример второй композиции:
    // {
    //     title: "Другая песня",
    //     artist: "Название исполнителя",
    //     src: "music/song-2.mp3",
    //     cover: "images/her-photo.jpg"
    // }
];

// ЭЛЕМЕНТЫ

const audio = document.getElementById("audioPlayer");

const playButton = document.getElementById("playButton");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeLabel =
    document.getElementById("currentTime");

const durationLabel =
    document.getElementById("duration");

const trackTitle =
    document.getElementById("trackTitle");

const trackArtist =
    document.getElementById("trackArtist");

const coverImage =
    document.getElementById("coverImage");

const playerMessage =
    document.getElementById("playerMessage");

let currentTrack = 0;

// ФОРМАТ ВРЕМЕНИ

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return minutes + ":" +
        String(remainingSeconds).padStart(2, "0");
}

// ЗАГРУЗКА ПЕСНИ

function loadTrack(index) {

    currentTrack = index;

    const track = playlist[currentTrack];

    audio.src = track.src;

    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;

    coverImage.src = track.cover;

    progress.value = 0;

    currentTimeLabel.textContent = "0:00";
    durationLabel.textContent = "0:00";

    playButton.textContent = "▶";

    playerMessage.textContent = "";

    prevButton.disabled = playlist.length < 2;
    nextButton.disabled = playlist.length < 2;
}

// ВОСПРОИЗВЕДЕНИЕ И ПАУЗА

playButton.addEventListener("click", async () => {

    if (audio.paused) {

        try {
            await audio.play();

            playButton.textContent = "Ⅱ";

            playerMessage.textContent =
                "♫ Музыка играет для тебя";

        } catch (error) {

            playerMessage.textContent =
                "Не удалось воспроизвести песню. Проверь файл music/song.mp3.";

        }

    } else {

        audio.pause();

        playButton.textContent = "▶";

        playerMessage.textContent =
            "Песня на паузе ♡";

    }

});

// ОБНОВЛЕНИЕ ПРОГРЕССА

audio.addEventListener("loadedmetadata", () => {

    durationLabel.textContent =
        formatTime(audio.duration);

});

audio.addEventListener("timeupdate", () => {

    if (!Number.isFinite(audio.duration)) {
        return;
    }

    const percent =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percent;

    currentTimeLabel.textContent =
        formatTime(audio.currentTime);

});

// ПЕРЕМОТКА ПЕСНИ

progress.addEventListener("input", () => {

    if (!Number.isFinite(audio.duration)) {
        return;
    }

    audio.currentTime =
        (progress.value / 100) * audio.duration;

});

// ГРОМКОСТЬ

volume.addEventListener("input", () => {

    audio.volume = Number(volume.value);

});

audio.volume = Number(volume.value);

// ПЕРЕКЛЮЧЕНИЕ ПЕСЕН

function changeTrack(direction) {

    audio.pause();

    currentTrack =
        (currentTrack + direction + playlist.length)
        % playlist.length;

    loadTrack(currentTrack);

    audio.play()
        .then(() => {
            playButton.textContent = "Ⅱ";
            playerMessage.textContent = "♫ Музыка играет для тебя";
        })
        .catch(() => {
            playerMessage.textContent =
                "Нажми Play, чтобы включить новую песню.";
        });

}

prevButton.addEventListener("click", () => {
    changeTrack(-1);
});

nextButton.addEventListener("click", () => {
    changeTrack(1);
});

// КОГДА ПЕСНЯ ЗАКОНЧИЛАСЬ

audio.addEventListener("ended", () => {

    playButton.textContent = "▶";

    playerMessage.textContent =
        "Песня закончилась. Хочешь послушать ещё раз? ❤️";

});

// ОШИБКА ФАЙЛА

audio.addEventListener("error", () => {

    playButton.textContent = "▶";

    playerMessage.textContent =
        "Файл песни не найден. Проверь папку music.";

});

// ЗАПУСК

loadTrack(0);
