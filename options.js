document.getElementById('saveBtn').onclick = () => {
  const white = document.getElementById('whitelistInput').value.split('\n').filter(i => i.trim());
  const black = document.getElementById('blacklistInput').value.split('\n').filter(i => i.trim());

  chrome.storage.local.set({ whitelist: white, blacklist: black }, () => {
    applyRules(white, black);
    document.getElementById('msg').innerText = "Başarıyla kaydedildi!";
  });
};

function applyRules(white, black) {
  let newRules = [];
  
  // Beyaz liste kuralları (Priority 2 - Engellemeyi deler)
  white.forEach((d, i) => {
    newRules.push({
      id: i + 100,
      priority: 2,
      action: { type: "allow" },
      condition: { urlFilter: `*${d.trim()}*` }
    });
  });

  // Kara liste kuralları (Priority 2 - Ekstra engelleme)
  black.forEach((d, i) => {
    newRules.push({
      id: i + 1000,
      priority: 2,
      action: { type: "block" },
      condition: { urlFilter: `*${d.trim()}*` }
    });
  });

  chrome.declarativeNetRequest.getDynamicRules(oldRules => {
    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: oldRules.map(r => r.id),
      addRules: newRules
    });
  });
}