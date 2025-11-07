// popup.js

const API = (typeof browser !== 'undefined') ? browser : chrome;

document.addEventListener("DOMContentLoaded", () => {
    const checkbox = document.getElementById("toggle");
    const body = document.body;

    const toggleDarkMode = async (isDark) => {
        // 1. Durumu kaydet
        await API.storage.local.set({ darkModeEnabled: isDark });

        // 2. Mesaj Gönder: Content script zaten Manifest tarafından yüklenmiş durumda.
        let tabs = await API.tabs.query({ active: true, currentWindow: true });
        const tab = tabs[0];

        if (!tab || tab.url.startsWith("chrome://") || tab.url.startsWith("about:")) return;

        try {
            // SADECE MESAJ GÖNDER! Enjeksiyon yok.
            API.tabs.sendMessage(tab.id, { darkMode: isDark });
        } catch (error) {
            // Content script henüz yüklenmediyse bu hata verebilir.
            console.error("Mesaj gönderme hatası:", error);
        }
    };

    // KALICI DURUMU YÜKLEME BLOĞU (Pop-up açılınca çalışır)
    API.storage.local.get(['darkModeEnabled'])
        .then((result) => {
            const isEnabled = result.darkModeEnabled === true;

            // AŞAMA 1: İkonu HAREKETSİZ ayarla
            checkbox.checked = isEnabled;

            // AŞAMA 2: Animasyonu etkinleştir (Kullanıcının tıklamasına hazır)
            body.classList.remove("no-transition");

            // AŞAMA 3: İlk açılışta da durumu sayfaya uygula (kalıcılık için)
            // Bu, ikona tıklanmış gibi durumu content script'e gönderir.
            toggleDarkMode(isEnabled);
        })
        .catch(error => console.error("Depolama yükleme hatası:", error));

    // Event listener aynı kalır
    checkbox.addEventListener('change', () => {
        toggleDarkMode(checkbox.checked);
    });
});