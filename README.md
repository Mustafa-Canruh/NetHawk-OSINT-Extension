ENGLISH
# 🦅 NetHawk - Fast OSINT Extension
*(Scroll down for Turkish 🇹🇷)*

NetHawk is a powerful, lightweight browser extension designed for Cybersecurity Professionals, SOC Analysts, and Bug Bounty Hunters. It eliminates the repetitive task of manually querying indicators of compromise (IoCs) by integrating Open-Source Intelligence (OSINT) directly into your right-click context menu.

## 🚀 Features
*   **Smart Context Menu:** Simply highlight any text, right-click, and select "Scan with NetHawk".
*   **Auto-Detection Engine:** Uses intelligent Regex to automatically classify the highlighted text as an **IPv4 Address**, **Domain**, or **Hash** (MD5/SHA256).
*   **Instant Routing:** Routes the detected IoC to the most relevant threat intelligence platforms instantly.
*   **Hacker-Friendly UI:** A modern, dark-themed popup interface tailored for security professionals.

## 🛠️ Supported OSINT Integrations
Depending on the detected data type, NetHawk provides one-click access to:
*   **IP Addresses:** VirusTotal, AbuseIPDB, Shodan
*   **Domains:** VirusTotal, Whois
*   **Hashes:** VirusTotal, Any.Run

## 📥 How to Install (Developer Mode)
Since this tool is currently in its open-source phase, you can easily install it locally on Google Chrome, Microsoft Edge, or Brave:
1. Clone this repository or download it as a ZIP file and extract it.
2. Open your browser and navigate to the extensions page:
   * Chrome: `chrome://extensions/`
   * Edge: `edge://extensions/`
3. Enable **"Developer mode"** in the top right corner.
4. Click on the **"Load unpacked"** button.
5. Select the folder where you extracted the NetHawk files.
6. The extension is now active and ready to hunt!

----------------------------------------------------------------------------------------------------------------------------------------------------------
TÜRKÇE
# 🇹🇷 NetHawk - Hızlı OSINT Eklentisi

NetHawk, Siber Güvenlik Uzmanları, SOC Analistleri ve Bug Bounty Avcıları için tasarlanmış güçlü ve hafif bir tarayıcı eklentisidir. Açık Kaynak İstihbaratını (OSINT) doğrudan sağ tık menünüze entegre ederek, manuel IoC (Uzlaşma Göstergeleri) sorgulama ameleliğini ortadan kaldırır.

## 🚀 Özellikler
*   **Akıllı Sağ Tık Menüsü:** Herhangi bir metni seçin, sağ tıklayın ve "NetHawk ile Tara" seçeneğini seçin.
*   **Otomatik Tespit Motoru:** Seçilen metnin bir **IPv4 Adresi**, **Domain** veya **Hash** (MD5/SHA256) olduğunu otomatik olarak sınıflandırmak için akıllı Regex algoritmaları kullanır.
*   **Anında Yönlendirme:** Tespit edilen veriyi anında en uygun tehdit istihbaratı platformlarına yönlendirir.
*   **Hacker Dostu Arayüz:** Güvenlik profesyonelleri için özel olarak tasarlanmış modern, karanlık temalı (dark mode) bir açılır pencere arayüzü.

## 🛠️ Desteklenen OSINT Entegrasyonları
Tespit edilen veri türüne bağlı olarak, NetHawk şunlara tek tıkla erişim sağlar:
*   **IP Adresleri:** VirusTotal, AbuseIPDB, Shodan
*   **Domainler:** VirusTotal, Whois
*   **Hash'ler:** VirusTotal, Any.Run

## 📥 Nasıl Kurulur (Geliştirici Modu)
Bu araç şu anda açık kaynak aşamasında olduğundan, Google Chrome, Microsoft Edge veya Brave üzerinde yerel olarak kolayca kurabilirsiniz:
1. Bu repoyu klonlayın veya ZIP dosyası olarak indirip klasöre çıkartın.
2. Tarayıcınızı açın ve eklentiler sayfasına gidin:
   * Chrome: `chrome://extensions/`
   * Edge: `edge://extensions/`
3. Sağ üst köşedeki **"Geliştirici modu"nu** (Developer mode) aktif edin.
4. **"Paketlenmemiş öğeyi yükle"** (Load unpacked) butonuna tıklayın.
5. NetHawk dosyalarını çıkardığınız klasörü seçin.
6. Eklenti artık aktif ve ava hazır!

## 🎯 Kullanım Örneği
1. Bir log dosyasında veya makalede şüpheli bir IP adresi (örn. `8.8.8.8`) görün.
2. Farenizle IP adresini seçin.
3. Sağ tıklayın ve **"NetHawk ile Tara"** seçeneğine basın.
4. NetHawk penceresi açılacak ve metnin bir IPv4 adresi olduğunu otomatik olarak tespit edecektir.
5. Tehdit raporunu anında görmek için tercih ettiğiniz OSINT kaynağına (örn. VirusTotal) tıklayın.

## 💻 Kullanılan Teknolojiler
*   HTML5 / CSS3 (Karanlık Tema Arayüz)
*   JavaScript (Regex & Background Service Workers)
*   Chrome Extensions API (Manifest V3)
