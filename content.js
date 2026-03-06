// Reklam öğelerini gizlemek için CSS enjekte et
const style = document.createElement('style');
style.innerHTML = `
    #player-ads, ytd-ad-slot-renderer, .ytp-ad-progress-list, 
    .ad-showing, .ad-interrupting { display: none !important; }
`;
document.head.appendChild(style);

function skipYoutubeAds() {
    const video = document.querySelector('video');
    const adShowing = document.querySelector('.ad-showing, .ad-interrupting');
    
    if (adShowing && video) {
        // 1. Reklamı sessize al ve 16 kat hızlandır (YouTube bunu anlamaz)
        video.muted = true;
        video.playbackRate = 16;
        
        // 2. Eğer "Atla" (Skip) butonu varsa anında tıkla
        const skipButton = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern');
        if (skipButton) {
            skipButton.click();
        } else {
            // Buton yoksa videoyu sona sar
            video.currentTime = video.duration - 0.1;
        }
    }
}

// Her saniye kontrol et
setInterval(skipYoutubeAds, 500);