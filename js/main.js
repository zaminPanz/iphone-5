let volume = 90;
let audioState = false;
let screenStatus = false;
const audio = document.getElementById('audio')

let currentApp = null;


switch (currentApp) {
    case "null":
    case null: {
        toggleScreen(false);

        console.log('Ekran kilitli')
    } break;
    case "lockScreen": { console.log('Kilit ekrani') } break;
    case "musicApp": { console.log('Muzik applikasiyonu') } break;

    default:
        { console.error("currentApp düzgün yazılmayıb") }
}

function volumeHTML() {
    document.getElementById('volumeRange').querySelector('input').value = volume;
    document.getElementById('volumeRange').querySelector('h2').innerText = volume + "%";
    audio.volume = volume / 100;
}

function toogleMusic() {
    audioState = !audioState;

    audioState ? audio.play() : audio.pause();
}

function changeVolume(vol, dec = true) {
    if (dec) {
        if (volume + vol > 100) {
            console.error(`Səsi bundan artıq artırmaq qadağandır!`);
        }

        volume + vol > 100 ?
            (volume = 100) :
            (volume += vol);

        volumeHTML();
    } else {
        if (volume - vol < 0) {
            console.error(`Səsi bundan artıq azaltmaq qadağandır!`);
        }

        volume - vol < 0 ?
            (volume = 0) :
            (volume -= vol);

        volumeHTML();
    }
}

function setVolume(vol) {
    volume = vol;
    volumeHTML();
}




// KeyUps 
document.addEventListener('keypress', (key) => {
    switch (key.code) {
        case "NumpadAdd": changeVolume(10, true); break;
        case "NumpadSubtract": changeVolume(10, false); break;
        case "Space": toogleMusic(); break;
    }

    // console.log(key)
})

// Set
volumeHTML()


function toogleFlash() {
    document.getElementById("flash").classList.add('active')

    setTimeout(() => { document.getElementById("flash").classList.remove('active') }, 500)
}

function toggleScreen(x = null) {
    if (x != null) {
        if (x) {
            screenStatus = true;
            document.querySelector('.ekran').classList.remove('locked')
        } else {
            screenStatus = false;
            document.querySelector('.ekran').classList.add('locked')
        }
    } else {
        if (screenStatus) {
            screenStatus = false;
            document.querySelector('.ekran').classList.add('locked')
        } else {
            screenStatus = true;
            document.querySelector('.ekran').classList.remove('locked')
        }
    }
}
