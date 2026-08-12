# Taskflow - Görev Yönetim Sistemi

Bu proje, ekiplerin günlük iş akışlarını, görev atamalarını ve süreç takibini daha verimli bir şekilde yönetebilmeleri amacıyla Node.js ve Express.js kullanılarak geliştirilmiş modüler bir RESTful API projesidir.

---

## 🚀 Teknik Mimari ve Özellikler
* **Sunucu Altyapısı:** Express.js çatısı kullanılarak 3000 numaralı port üzerinden HTTP isteklerini kabul eden bir yapı kurulmuştur (`app.js`).
* **Modüler Routing:** Tüm görev (task) operasyonları `taskRoutes.js` dosyası altında ayrı bir rotada toplanmıştır.
* **Middleware (Ara Katman):** Sunucuya gelen her isteğin zamanını ve metodunu konsola kaydeden bir Logger ara katmanı barındırır.
* **Bellek Üzerinde Veri Yönetimi (In-Memory Storage):** Veriler geçici olarak dizi (array) yapısında tutulur.
* **CRUD Operasyonları:** Eksiksiz bir şekilde Create, Read, Update ve Delete işlemleri desteklenir.

---

## 🛠️ Proje Dosya Yapısı
taskflow/
├── node_modules/       # Proje bağımlılıkları ve kütüphaneler
├── routes/
│   └── taskRoutes.js   # Görev rotalarının (endpoints) tanımlandığı modül
├── app.js              # Sunucunun başlatıldığı ve middleware'lerin bağlandığı ana dosya
└── package.json        # Proje konfigürasyonu ve bağımlılık listesi

---

## ⚙️ Kurulum ve Çalıştırma Rehberi

Projeyi yerel bilgisayarınızda çalıştırmak için sırasıyla şu adımları izleyin:

1. **Depoyu Klonlayın veya İndirin:**
   Proje klasörünün bulunduğu dizine terminal üzerinden gidin:
   ```bash
   cd taskflow
