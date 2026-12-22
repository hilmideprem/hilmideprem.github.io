> **Kısaca:** {{appName}}, fıkhi sorularınıza yapay zekâ ile cevap veren bir İslami bilgi asistanıdır. Sorduğunuz sorular cevap üretilebilmesi için Google'ın Gemini API hizmetine gönderilir. Kaydettiğiniz sorular ve cevaplar yalnızca cihazınızda saklanır. Uygulama Google Mobile Ads üzerinden reklam gösterir; hesap, analitik veya çökme raporlama SDK'sı yoktur.

## 1. Biz kimiz

iOS için {{appName}} ("Uygulama"), bağımsız geliştirici {{developer}} ("biz", "bize", "bizim") tarafından geliştirilir ve yayımlanır. Bu politikada açıklanan şekilde işlediğimiz kişisel veriler bakımından veri sorumlusu biziz.

Gizlilikle ilgili soru ve talepleriniz için bize [{{email}}](mailto:{{email}}) adresinden ulaşabilirsiniz.

Bu politika, Uygulamanın hangi bilgileri nasıl ve neden işlediğini ve sahip olduğunuz seçenekleri açıklar. Uygulama ve bu web sitesi için geçerlidir.

{{appName}} tarafından üretilen cevaplar otomatik olarak hazırlanır; hata veya eksiklik içerebilir ve dini danışmanlık ya da fetva niteliği taşımaz. Ayrıntılar için [Kullanım Koşulları]({{terms}}) sayfasına bakabilirsiniz.

## 2. Cihazınızda saklanan bilgiler

{{appName}} hesap gerektirmez ve tarafımızca işletilen bir sunucusu yoktur. Uygulamanın çalışabilmesi için bazı bilgiler cihazınızın kendi özel depolama alanında (uygulama korumalı alanı ve `UserDefaults`) saklanır:

- **Kaydettiğiniz sorular:** kaydetmeyi seçtiğiniz soru metni, üretilen cevap ve kayıt tarihi.
- **Soru hakkı takibi:** son soru zamanlarınız (dakikalık soru limitini uygulamak için son 60 saniyeye ait zaman damgaları) ve reklam izleyerek kazandığınız ek soru hakları.
- **Uygulama tercihleri:** Uygulamanın çalışması için tutulan küçük yerel ayarlar.

Kaydetmediğiniz sorular ve cevaplar, soru ekranından ayrıldığınızda cihazınızda kalıcı olarak saklanmaz. Kaydettiğiniz soruları Uygulama içindeki "Kaydedilen Sorular" bölümünden tek tek silebilir veya Uygulamayı kaldırarak tümünü silebilirsiniz.

Bu bilgiler cihazınızda oluşturulur, cihazınızda kalır ve **bize iletilmez ya da işlettiğimiz bir sunucuda saklanmaz**. Bu veriler bize hiç ulaşmadığı için sizin adınıza göremez, kurtaramaz veya silemeyiz.

iCloud Yedekleme veya bilgisayar yedeklemesi kullanıyorsanız, siz o yedeği kaldırana kadar cihaz yedeğiniz Uygulamanın kayıtlı verilerini içerebilir; yedekler sizin ve Apple'ın kontrolündedir, bizim değil. {{appName}} iCloud ile senkronize olmaz.

## 3. Sorularınızın işlenmesi ve yapay zekâ

Bir soru sorduğunuzda Uygulama, sorunuzu ve cevap üretmek için kullanılan standart yönlendirme metnini şifreli bir bağlantı (HTTPS) üzerinden **Google LLC tarafından sunulan Gemini API** hizmetine (`generativelanguage.googleapis.com`) gönderir. Google, cevabı üretip Uygulamaya geri döndürür.

Bu işlem sırasında:

- **Gönderilen içerik:** soru metniniz ve yapay zekâ modeline cevap üretmesi için kullanılan sabit talimat metni. Soru metnine kendi cihazınızdan yazdığınız her şey dahildir.
- **Teknik veriler:** isteğin iletilebilmesi için IP adresiniz, cihaz/işletim sistemi bilgileri ve Google'ın hizmet güvenliği ve kötüye kullanımı önleme amacıyla işleyebileceği standart istek kayıtları gibi teknik veriler Google tarafından alınabilir.
- **Tarafımızca saklama:** Sorunuzu veya cevabı kendi sunucularımızda saklamayız. Cevap, siz kaydetmeyi seçmedikçe yalnızca soru ekranında gösterilir.

Google, Gemini API'yi kendi [Gemini API Kullanım Koşulları](https://ai.google.dev/gemini-api/terms) ve [Google Gizlilik Politikası](https://policies.google.com/privacy?hl=tr) kapsamında sunar. Google'ın verileri nasıl işlediği ve sakladığı hakkında ayrıntılar için bu belgelere bakabilirsiniz.

**Önemli:** Sorularınız dini inancınıza ilişkin bilgiler içerebilir. Sorunuza adınız, e-posta adresiniz, telefon numaranız veya sizi tanımlayabilecek diğer kişisel bilgileri yazmamanızı öneririz. Sorunuzu gönderdiğinizde, soru metninin cevap üretilmesi amacıyla Google'a iletileceğini ve yukarıda açıklandığı şekilde işleneceğini kabul etmiş olursunuz.

## 4. Reklamlar (Google Mobile Ads)

{{appName}} ücretsizdir ve reklamlarla desteklenir. Uygulamada **Google LLC tarafından sunulan Google Mobile Ads (AdMob)** hizmeti kullanılır:

- Soru ekranının altında bir **banner reklam** gösterilir.
- Dakikalık soru limitine ulaştığınızda, isterseniz kısa bir **ödüllü reklam** izleyerek ek bir soru hakkı kazanabilirsiniz. Ödüllü reklam isteğe bağlıdır.

Bir reklam istendiğinde ve gösterildiğinde Google Mobile Ads SDK'sı aşağıdaki bilgileri otomatik olarak toplayabilir ve işleyebilir:

- izin verilen durumlarda Reklam Tanımlayıcısı (IDFA) dahil cihaz tanımlayıcıları;
- IP adresi ve bundan türetilen genel (yaklaşık) konum;
- cihaz modeli, işletim sistemi sürümü, dil ve uygulama sürümü gibi cihazınıza ve uygulamaya ilişkin bilgiler;
- gösterimler, tıklamalar, tamamlanan izlemeler ve kazanılan ödüller gibi reklam etkileşim verileri;
- reklam sunumuyla ilgili tanılama ve performans verileri.

Google bu bilgileri reklam sunmak, performanslarını ölçmek, izin verdiğiniz durumlarda reklamları kişiselleştirmek, dolandırıcılık ve kötüye kullanımı önlemek ve yasal yükümlülüklere uymak için kullanır.

**Bizim aldığımız bilgiler:** Google'dan kişisel verilerinizi almayız. Yalnızca kaç reklam gösterildiği ve tahmini kazançlar gibi toplu veya tahmini raporları görebiliriz.

**İzleme izni:** Uygulama şu anda iOS'un Uygulama İzleme Şeffaflığı (ATT) iznini istemez ve sizi diğer şirketlerin uygulama ve web siteleri genelinde izlemek için IDFA'yı kullanmaz. İleride ATT istemini ekler veya reklam ayarlarını değiştirirsek bu politikayı güncelleriz. İzleme tercihlerinizi iOS cihazınızda **Ayarlar → Gizlilik ve Güvenlik → İzleme** bölümünden yönetebilir, reklam tanımlayıcınızı sıfırlayabilir veya sınırlayabilirsiniz. Google reklam kişiselleştirme ayarlarınızı [Google Reklam Ayarları](https://adssettings.google.com) üzerinden yönetebilirsiniz.

Ayrıntılar için Google'ın politikalarına bakabilirsiniz:

- [Google Gizlilik Politikası](https://policies.google.com/privacy?hl=tr)
- [Google, hizmetlerini kullanan site veya uygulamalardan gelen bilgileri nasıl kullanır?](https://policies.google.com/technologies/partner-sites?hl=tr)
- [Google reklamcılıkta çerezleri ve cihaz tanımlayıcılarını nasıl kullanır?](https://policies.google.com/technologies/ads?hl=tr)
- [AdMob reklam teknolojisi sağlayıcıları](https://support.google.com/admob/answer/9012903?hl=tr)

## 5. Bu web sitesi

Bu web sitesi statik bir sitedir. Çerez, analitik veya izleme betiği kullanmaz. Neredeyse tüm web sitelerinde olduğu gibi barındırma sağlayıcısı, siteyi sunmak ve güvenliğini sağlamak amacıyla sunucu günlüklerinde IP adresi, tarayıcı türü ve istenen sayfa gibi standart teknik verileri işleyebilir. Bu verileri sizi tanımlamak için kullanmayız. Bize e-posta gönderirseniz e-posta adresinizi ve mesajınızı alırız; bunları yalnızca size yanıt vermek için kullanırız.

## 6. Uygulamanın yapmadıkları

- Kullanıcı hesabı, oturum açma, e-posta adresi veya telefon numarası yoktur.
- Kişilerinize, fotoğraflarınıza, kameranıza, mikrofonunuza, konumunuza, sağlık verilerinize veya dosyalarınıza erişmez.
- Geliştirici tarafından işletilen analitik veya çökme raporlama SDK'sı yoktur.
- Kişisel bilgilerinizi tarafımızca satmayız.
- Uygulama içi satın alma, abonelik veya ödeme işleme yoktur.
- Verilerinizi saklayan, tarafımızca işletilen bir sunucu veya veritabanı yoktur.
- Sorularınızı kendi sunucularımızda saklamayız; soru işleme Google'ın Gemini API hizmeti üzerinden gerçekleşir.

## 7. İşlemenin hukuki sebepleri (AEA, Birleşik Krallık ve İsviçre)

Avrupa Ekonomik Alanı, Birleşik Krallık veya İsviçre'de yaşıyorsanız işlemelerimiz şu hukuki sebeplere dayanır:

- **Açık rıza** (GDPR md. 6(1)(a) ve gerektiğinde md. 9(2)(a)): Sorduğunuz sorular dini inancınıza ilişkin özel nitelikli kişisel veri içerebilir. Bu bilgileri yalnızca siz soru gönderdiğinizde ve cevap üretilmesi amacıyla Google'a ileterek işleriz; soruyu göndererek buna açık rıza vermiş olursunuz. Ayrıca uygulamalar ve siteler arası izleme veya kişiselleştirilmiş reklamcılık için gerekli olduğunda ve yalnızca izin vermeniz durumunda rızaya dayanırız.
- **Meşru menfaat** (GDPR md. 6(1)(f)): reklamların gösterilmesi, Uygulamanın güvenli ve çalışır durumda tutulması, kötüye kullanımın (örneğin otomatik sorguların) ve dolandırıcılığın önlenmesi için. Bu menfaatleri haklarınızla dengeledik; aşağıda açıklandığı şekilde itiraz edebilirsiniz.
- **Hukuki yükümlülük** (GDPR md. 6(1)(c)): yürürlükteki mevzuata uymamız gereken hâllerde.

Kişisel verileri kendimiz sunucularda saklamayız; bu politikada açıklanan soru işleme ve reklam verileri Google tarafından, Google'ın politikalarında ve aldığı izin sinyallerinde açıklandığı üzere kendi hukuki sebepleriyle işlenir.

## 8. Gizlilik haklarınız

Yaşadığınız yere bağlı olarak aşağıdaki haklara sahip olabilirsiniz:

- kişisel verilerinizin işlenip işlenmediğini ve nasıl işlendiğini öğrenme; erişim, kopya, düzeltme, silme, kısıtlama veya taşınabilirlik talep etme;
- meşru menfaate dayalı işlemeye itiraz etme ve rızanızı istediğiniz zaman geri çekme (daha önce yapılan işlemelerin hukukiliğini etkilememek kaydıyla);
- yerel veri koruma otoritenize şikâyette bulunma.

**AEA / Birleşik Krallık / İsviçre:** Bu hakları işlediğimiz veriler için bize, soru işleme ve reklam verileri için Google'a karşı kullanabilirsiniz. Yerel denetim otoritenize (örneğin Birleşik Krallık'ta ICO'ya veya AB'de ulusal veri koruma otoritenize) şikâyette bulunabilirsiniz.

**Türkiye (KVKK):** 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında bize başvurarak kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve verilerin aktarıldığı üçüncü kişileri öğrenme, düzeltme veya silinmesini isteme, bu işlemlerin üçüncü kişilere bildirilmesini isteme, işlemeye itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı [{{email}}](mailto:{{email}}) adresine iletebilirsiniz.

**Amerika Birleşik Devletleri (Kaliforniya ve benzeri yasalar):** Kişisel bilgileri para karşılığında satmayız. İzleme izni verilmesi durumunda reklam ortaklarının tanımlayıcıları bağlamlar arası davranışsal reklamcılık için kullanması Kaliforniya hukuku kapsamında "paylaşım" sayılabilir. iOS Ayarlar'da izlemeye izin vermeyerek ve Google Reklam Ayarları'nı kullanarak bu paylaşımdan istediğiniz zaman vazgeçebilirsiniz. Bu haklarınızı kullandığınız için size ayrımcılık yapmayız.

Kaydettiğiniz sorular cihazınızda saklandığından, bu veriler üzerindeki haklarınızı kullanmanın en hızlı yolu ilgili kaydı Uygulama içinden silmek veya Uygulamayı kaldırmaktır. Google'a gönderilen sorular ve reklam verileri için yukarıda bağlantısı verilen Google araçlarını kullanabilir veya doğru yönlendirme için bizimle iletişime geçebilirsiniz. Yanıt vermeden önce mümkün olan durumlarda talebinizi doğrulamamız gerekebilir.

## 9. Çocukların gizliliği

{{appName}} genel izleyici kitlesine yönelik bir bilgi asistanıdır ve 13 yaşın (AEA ve Birleşik Krallık'ta 16 yaşın) altındaki çocuklara yönelik değildir. Çocuklardan bilerek kişisel bilgi toplamayız. Bir ebeveyn veya vasi olarak çocuğunuzun Uygulamada kişisel bilgi içeren bir soru gönderdiğini düşünüyorsanız [{{email}}](mailto:{{email}}) adresinden bize ulaşın; gerekli adımları atalım. Ebeveynler ayrıca Apple'ın Ekran Süresi ve aile denetimlerini kullanarak çocuğun cihazındaki kullanımı sınırlayabilir.

## 10. Verilerin saklanması ve silinmesi

- **Cihazınızda:** kaydettiğiniz sorular, siz ilgili kaydı silene veya Uygulamayı kaldırana kadar saklanır. Soru limiti için tutulan zaman damgaları yalnızca son 60 saniyeye ait olanlarla sınırlıdır ve ek soru hakları kullanıldıkça ya da Uygulama kaldırıldıkça silinir.
- **Google tarafından:** soru metinleri ve reklam verileri, Google'ın Gemini API koşulları ve gizlilik politikası ile Google hesap ayarlarınıza göre Google tarafından saklanır.
- **Bizim tarafımızdan:** sorularınızın, cevaplarınızın veya reklam verilerinizin bir kopyasını tutmayız; dolayısıyla saklayacağımız veya sileceğimiz bir veri yoktur.

## 11. Güvenlik

Kaydettiğiniz sorular, iOS'un yerleşik uygulama güvenliğiyle korunan Uygulama korumalı alanında (sandbox) saklanır. Sorular Google Gemini API'ye ve reklam istekleri Google Mobile Ads SDK'sı tarafından şifreli (HTTPS) bağlantılar üzerinden iletilir. Hiçbir saklama veya iletim yöntemi tamamen güvenli değildir; bu nedenle mutlak güvenlik garanti edemeyiz.

## 12. Uluslararası veri aktarımları

Google küresel çapta faaliyet gösterdiğinden soru metinleri ve reklamlarla ilgili veriler, Standart Sözleşme Maddeleri ve AB–ABD Veri Gizliliği Çerçevesi gibi uygun güvencelerle Amerika Birleşik Devletleri dahil olmak üzere sizin ülkeniz dışındaki ülkelere aktarılabilir ve orada işlenebilir. Ayrıntılar için Google'ın gizlilik politikasına ve Gemini API koşullarına bakın.

## 13. Bu politikadaki değişiklikler

Bu politikayı zaman zaman güncelleyebiliriz. Güncellediğimizde bu sayfanın üst kısmındaki "Son güncelleme" tarihini değiştiririz. Değişiklik önemliyse yürürlüğe girmeden önce Uygulamada veya bu sayfada bunu vurgularız. Güncellemeden sonra Uygulamayı kullanmaya devam etmeniz güncellenmiş politikayı kabul ettiğiniz anlamına gelir.

## 14. İletişim

Gizlilikle ilgili soru, talep veya şikâyetleriniz için bize [{{email}}](mailto:{{email}}) adresinden e-posta gönderin veya [{{siteUrl}}]({{siteUrl}}) adresini ziyaret edin.
