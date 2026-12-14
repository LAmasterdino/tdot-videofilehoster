const video = document.getElementById("mainVideo");
const fullscreenButton = document.getElementById("fullscreenButton");

// Vollbild aktivieren
fullscreenButton.addEventListener("click", async () => {
    try {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        } else if (video.requestFullscreen) {
            await video.requestFullscreen();
        } else if (video.webkitEnterFullscreen) {
            // Fallback für Safari auf iOS
            video.webkitEnterFullscreen();
        }
    } catch (error) {
        console.error("Vollbildmodus konnte nicht aktiviert werden:", error);
    }
});

// Button-Beschriftung aktualisieren
document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        fullscreenButton.textContent = "⛶ Vollbild verlassen";
    } else {
        fullscreenButton.textContent = "⛶ Vollbild";
    }
});

// Kontextmenü auf dem Video unterdrücken
video.addEventListener("contextmenu", (event) => {
    event.preventDefault();
});
