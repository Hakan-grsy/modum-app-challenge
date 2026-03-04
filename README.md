# MODUM - Öğrenci İyi Oluş Platformu

Bu proje, Yerelde Uygulama Geliştirme Challenge'ı kapsamında React Native ve Expo kullanılarak geliştirilmiş bir mobil arayüz (Frontend) uygulamasıdır.

## 🎥 Uygulama Demo Videosu
Uygulamanın çalışır haldeki kısa demo videosunu aşağıdan izleyebilirsiniz:
👉 [Uygulama Demo Videosu İçin Tıklayın] https://youtube.com/shorts/713_GW78vsQ

## 📦 APK Dosyası ve Test Talimatları (ÖNEMLİ!)
Proje klasöründeki `apk` dizininde uygulamanın `app-debug.apk` dosyası bulunmaktadır. **Lütfen dikkat:** Bu bir "Geliştirici Sürümü" (Development Build) olduğu için doğrudan açıldığında çalışmayacaktır. 

APK'yı telefonunuzda test etmek için şu adımları izlemelisiniz:
1. Telefonunuzun ve bilgisayarınızın **aynı Wi-Fi ağına** bağlı olduğundan emin olun.
2. Bilgisayarınızda terminali açıp proje dizininde şu komutu çalıştırarak sunucuyu başlatın:
    ```bash
    npx expo start
    ```
3. Sunucu çalıştıktan sonra telefonunuza kurduğunuz APK'yı açın. Uygulama, bilgisayarınızdaki yerel sunucuya bağlanarak sorunsuz çalışacaktır.

## 🚀 Bilgisayarda Nasıl Çalıştıracağım? (Kaynak Kod Kurulumu)
Projeyi tamamen kendi bilgisayarınızda derleyip çalıştırmak isterseniz aşağıdaki adımları izleyebilirsiniz:

1. Projeyi bilgisayarınıza klonlayın:
    ```
    git clone https://github.com/Hakan-grsy/modum-app-challenge
    ```
2. İndirilen proje dizinine girin ve gerekli paketleri yükleyin:
    ```
    cd <INDIRILEN_KLASOR_ADI>
    npm install
    ```
3. Uygulamayı başlatın:
    ```
    npx expo start
    ```
4. Sunucu (Expo) çalıştıktan sonra, `apk` klasöründeki APK dosyasını telefonunuza veya Android emülatörünüze kurup açarak uygulamayı test edebilirsiniz.