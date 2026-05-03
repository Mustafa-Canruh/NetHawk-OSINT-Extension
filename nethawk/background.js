const MENU_ID = "nethawk-scan-selection";
const STORAGE_KEY = "nethawkLastScan";

const PATTERNS = {
  ipv4:
    /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/,
  domain:
    /^(?!:\/\/)(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[A-Za-z]{2,63}$/,
  md5: /^[a-fA-F0-9]{32}$/,
  sha1: /^[a-fA-F0-9]{40}$/,
  sha256: /^[a-fA-F0-9]{64}$/
};

function detectDataType(value) {
  const text = (value || "").trim();
  if (!text) return "unknown";

  if (PATTERNS.ipv4.test(text)) return "ip";
  if (PATTERNS.domain.test(text)) return "domain";
  if (PATTERNS.sha256.test(text)) return "hash-sha256";
  if (PATTERNS.sha1.test(text)) return "hash-sha1";
  if (PATTERNS.md5.test(text)) return "hash-md5";

  return "unknown";
}

async function saveScan(selectionText) {
  const cleaned = (selectionText || "").trim();
  const payload = {
    raw: cleaned,
    type: detectDataType(cleaned),
    scannedAt: new Date().toISOString()
  };

  await chrome.storage.local.set({ [STORAGE_KEY]: payload });
  return payload;
}

function createContextMenu() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID,
      title: "NetHawk ile Tara",
      contexts: ["selection"]
    });
  });
}

chrome.runtime.onInstalled.addListener(() => {
  createContextMenu();
});

chrome.runtime.onStartup.addListener(() => {
  createContextMenu();
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== MENU_ID) return;

  const selectedText = info.selectionText || "";
  await saveScan(selectedText);

  try {
    await chrome.action.openPopup();
  } catch (error) {
    const activeTab = tab?.id ?? "";
    console.debug("Popup could not be opened directly.", { error, activeTab });
    chrome.tabs.create({ url: chrome.runtime.getURL("popup.html") });
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== "NETHAWK_SCAN_TEXT") return;

  saveScan(message.payload)
    .then((scan) => sendResponse({ ok: true, scan }))
    .catch((error) => sendResponse({ ok: false, error: String(error) }));

  return true;
});