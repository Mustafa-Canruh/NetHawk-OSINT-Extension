const STORAGE_KEY = "nethawkLastScan";

const typeLabelMap = {
  ip: "IPv4",
  domain: "Domain",
  "hash-md5": "MD5 Hash",
  "hash-sha1": "SHA1 Hash",
  "hash-sha256": "SHA256 Hash",
  unknown: "Bilinmiyor"
};

function getActionsByType(type, value) {
  const encoded = encodeURIComponent(value);

  const actionsByType = {
    ip: [
      {
        label: "VirusTotal - IP",
        url: `https://www.virustotal.com/gui/ip-address/${encoded}`
      },
      {
        label: "AbuseIPDB - IP",
        url: `https://www.abuseipdb.com/check/${encoded}`
      },
      {
        label: "Shodan - IP",
        url: `https://www.shodan.io/host/${encoded}`
      }
    ],
    domain: [
      {
        label: "VirusTotal - Domain",
        url: `https://www.virustotal.com/gui/domain/${encoded}`
      },
      {
        label: "Whois Lookup",
        url: `https://who.is/whois/${encoded}`
      }
    ],
    "hash-md5": [
      {
        label: "VirusTotal - Hash",
        url: `https://www.virustotal.com/gui/file/${encoded}`
      },
      {
        label: "ANY.RUN Search",
        url: `https://app.any.run/submissions/#search/${encoded}`
      }
    ],
    "hash-sha1": [
      {
        label: "VirusTotal - Hash",
        url: `https://www.virustotal.com/gui/file/${encoded}`
      },
      {
        label: "ANY.RUN Search",
        url: `https://app.any.run/submissions/#search/${encoded}`
      }
    ],
    "hash-sha256": [
      {
        label: "VirusTotal - Hash",
        url: `https://www.virustotal.com/gui/file/${encoded}`
      },
      {
        label: "ANY.RUN Search",
        url: `https://app.any.run/submissions/#search/${encoded}`
      }
    ]
  };

  return actionsByType[type] || [];
}

function createActionButton({ label, url }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "action-btn";
  button.textContent = label;
  button.addEventListener("click", () => {
    chrome.tabs.create({ url });
  });
  return button;
}

function renderActions(type, value) {
  const actionRoot = document.getElementById("actions");
  actionRoot.innerHTML = "";

  if (!value || type === "unknown") {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Desteklenen bir değer seçildiğinde kaynaklar burada görünecek.";
    actionRoot.appendChild(empty);
    return;
  }

  const actions = getActionsByType(type, value);
  actions.forEach((item) => actionRoot.appendChild(createActionButton(item)));
}

function setTypeAppearance(type) {
  const typeElement = document.getElementById("detectedType");
  typeElement.className = "";
  typeElement.classList.add("type", `type-${type}`);
  typeElement.textContent = typeLabelMap[type] || typeLabelMap.unknown;
}

async function initPopup() {
  const result = await chrome.storage.local.get(STORAGE_KEY);
  const lastScan = result?.[STORAGE_KEY];

  const valueElement = document.getElementById("selectedValue");

  if (!lastScan || !lastScan.raw) {
    valueElement.textContent = "Henüz tarama yapılmadı.";
    setTypeAppearance("unknown");
    renderActions("unknown", "");
    return;
  }

  valueElement.textContent = lastScan.raw;
  setTypeAppearance(lastScan.type || "unknown");
  renderActions(lastScan.type || "unknown", lastScan.raw);
}

document.addEventListener("DOMContentLoaded", initPopup);