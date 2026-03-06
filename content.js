function removeAds() {

  const selectors = [
    '.ytd-display-ad-renderer',
    '.ytd-promoted-video-renderer',
    '.ytp-ad-module',
    '.video-ads',
    '#player-ads',
    '.ytp-ad-overlay-container'
  ]

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.remove()
    })
  })
}

setInterval(removeAds, 2000)