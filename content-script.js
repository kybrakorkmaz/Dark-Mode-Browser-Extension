// content-script.js

const API = (typeof browser !== 'undefined') ? browser : chrome;

function enableDarkMode() {
    document.documentElement.classList.add("dark-mode");
}

function disableDarkMode(){
    document.documentElement.classList.remove("dark-mode");
}

// 1. SAYFA YENİLEME KALICILIĞI (Çalışması gerekiyor)
API.storage.local.get(['darkModeEnabled'])
    .then((result) => {
        if (result.darkModeEnabled === true) {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    });

// 2. POP-UP MESAJ DİNLEYİCİSİ
API.runtime.onMessage.addListener((req) => {
    if (req.darkMode === true) {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
});