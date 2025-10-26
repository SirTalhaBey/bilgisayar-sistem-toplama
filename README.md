💻 PC Builder Assistant (Next.js + TypeScript)

Bu proje, kullanıcıların kendi bilgisayar sistemlerini sanal ortamda oluşturmalarına olanak tanıyan modern bir web uygulamasıdır. Kullanıcılar işlemci, anakart, RAM ve ekran kartı gibi donanım bileşenlerini seçerek kişisel bilgisayar konfigürasyonlarını oluşturabilir. Proje, ITopya’nın “Kendin Topla” özelliğinden esinlenmiştir.

🚀 Genel Özellikler

Bileşen Seçimi: İşlemci, anakart, RAM, ekran kartı, kasa, PSU gibi kategorilerden parçalar seçilebilir.

Akıllı Uyumluluk Kontrolü: Seçilen bir bileşen (örneğin işlemci) diğer kategorilerde yalnızca uyumlu parçaların listelenmesini sağlar.

Canlı Fiyat Hesaplama: Seçilen donanımların toplam maliyeti anlık olarak güncellenir ve kullanıcıya gösterilir.

Zengin Veri Seti: Donanım verileri (CPU, GPU, RAM, vb.) detaylı JSON dosyaları üzerinden yönetilir.

Modern Kullanıcı Arayüzü: Next.js App Router yapısı ve Tailwind CSS ile oluşturulmuş, responsive ve estetik bir tasarıma sahiptir.

⚙️ Kullanılan Teknolojiler
Alan	Teknoloji
Framework	Next.js (App Router)
Programlama Dili	TypeScript
Stil	Tailwind CSS
İkonlar	lucide-react
Veri Yönetimi	Statik JSON dosyaları
🧩 Kurulum ve Çalıştırma

Projeyi yerel ortamda başlatmak için şu adımları izle:

Depoyu klonla:

git clone https://github.com/SirTalhaBey/bilgisayar-sistem-toplama.git
cd bilgisayar_toplama_sitesi


Gerekli bağımlılıkları yükle:

npm install
# veya
yarn install
# veya
pnpm install


Geliştirme sunucusunu başlat:

npm run dev
# veya
yarn dev
# veya
pnpm dev


Tarayıcıdan görüntüle:
http://localhost:3000

📂 Proje Dizini

Proje, Next.js’in App Router mimarisini takip eder:

├── app/
│   ├── globals.css          # Global Tailwind stilleri
│   ├── layout.tsx           # Uygulama ana layout dosyası
│   └── page.tsx             # Ana PC toplama sihirbazı sayfası
│
├── components/
│   ├── BottomNavBar.tsx     # Alt gezinme menüsü
│   ├── PartList.tsx         # Parça seçimi için liste bileşeni
│   └── Summary.tsx          # Seçilen bileşenlerin özet görünümü
│
├── data/
│   ├── index.ts             # JSON verilerini içe aktarma ve tip tanımlama
│   ├── islemci.json         # İşlemci verileri
│   ├── anakart.json         # Anakart verileri
│   └── ...                  # Diğer donanım dosyaları
│
├── types/
│   └── parts.ts             # TypeScript arayüzleri
│
├── public/                  # Görseller ve statik dosyalar
├── tailwind.config.ts       # Tailwind yapılandırma dosyası
├── tsconfig.json            # TypeScript yapılandırma ayarları
└── package.json             # Bağımlılıklar ve komutlar

📊 Veri Kaynağı

Tüm donanım bilgileri data/ klasörü altında yer alan statik JSON dosyalarından alınır.
Bu dosyalar şunları içerir:

Ürün adı, marka ve model bilgileri

Teknik özellikler (örneğin çekirdek sayısı, watt değeri, form faktörü)

Fiyat ve stok bilgileri

Uyumluluk kriterleri

💡 Gelecekteki Geliştirmeler

Kullanıcıların kendi sistemlerini kaydedip paylaşabilmesi

Marka ve fiyat filtreleme özellikleri

Seçilen kasanın içinin 3D görselleştirmesi

JSON yerine veritabanı entegrasyonu (ör. PostgreSQL, MongoDB)
