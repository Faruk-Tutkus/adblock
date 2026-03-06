document.addEventListener('DOMContentLoaded', async () => {
  const siteToggle = document.getElementById('siteToggle');
  const currentDomainEl = document.getElementById('currentDomain');
  
  // Aktif sekmeyi al
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  let domain = new URL(tab.url).hostname;
  currentDomainEl.innerText = domain;

  // Beyaz listeyi kontrol et
  chrome.storage.local.get(['whitelist'], (res) => {
    const whitelist = res.whitelist || [];
    siteToggle.checked = !whitelist.includes(domain);
  });

  // Bu site için aç/kapat
  siteToggle.addEventListener('change', () => {
    chrome.storage.local.get(['whitelist'], (res) => {
      let whitelist = res.whitelist || [];
      if (!siteToggle.checked) {
        if (!whitelist.includes(domain)) whitelist.push(domain);
      } else {
        whitelist = whitelist.filter(d => d !== domain);
      }
      
      chrome.storage.local.set({ whitelist }, () => {
        updateDynamicRules(whitelist);
        chrome.tabs.reload(tab.id); // Değişikliği hemen görmek için sayfayı yenile
      });
    });
  });

  document.getElementById('openOptions').onclick = () => chrome.runtime.openOptionsPage();
});

// Beyaz listedeki siteler için "allow" kuralı oluşturur
function updateDynamicRules(whitelist) {
  const rules = whitelist.map((domain, index) => ({
    id: index + 100, // Statik kurallarla çakışmasın diye 100'den başlattık
    priority: 2, // Statik kurallardan (priority 1) daha üstün
    action: { type: "allow" },
    condition: { urlFilter: `*${domain}*`, resourceTypes: ["main_frame", "sub_frame", "script", "image"] }
  }));

  chrome.declarativeNetRequest.getDynamicRules(oldRules => {
    const oldIds = oldRules.map(r => r.id);
    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: oldIds,
      addRules: rules
    });
  });
}