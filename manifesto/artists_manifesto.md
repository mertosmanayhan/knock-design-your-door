# Sanatçı Manifestosu
## KNOCK — Design Your Door
**Mert Osman Ayhan**
*CSE 358 Introduction to Artificial Intelligence — Spring 2025–2026*

---

## Neden Bu Medium?

Küçük bir çocuktum, henüz parmakların tellerle konuşmayı öğrendiği yaşlarda, bağlamayla tanıştım. O günden bu yana müzik benim için bir araç olmaktan çıktı — bir dil oldu. Söyleyemediklerimi telde söyledim, ifade edemediklerimi notalara gömdüm. Yıllar içinde hem müzisyen hem mühendis kimliğini taşıyan biri olarak büyüdüm; vatanıma, milletim faydalı olmak için çalışan biri olmak istedim hep. Bu iki kimlik — sanatçı ve teknik insan — çoğu zaman ayrı koridorlarda yürüdü. Bu proje onları ilk kez aynı kapının önünde buluşturdu.

Interaktif bir web deneyimi seçtim çünkü bu medium hem kulağa hem zihne hem de yüreğe aynı anda ulaşabilen tek form. Bir kullanıcı ekrana bir şey yazdığında — veda edemediği bir şeyi, bir kaybı, bir özlemi — o metin artık sadece veri değil. Bir itiraf. Ve bir itirafın karşılığı teknik bir çıktı olamaz; şiir olmalı, müzik olmalı. Bu yüzden ne saf bir müzik projesi ne de saf bir yazılım projesi yaptım. İkisinin ortasındaki o dar kapıyı seçtim.

---

## Beni Yakalayan Neydi?

"Knockin' on Heaven's Door"u ilk duyduğumda bir şey oldu içimde — tam olarak ne olduğunu tarif edemem, ama sessizce oturdum ve bir daha çaldım. Sonra bir daha.

Şarkının tarihi bağlamını araştırmaya başladığımda anladım neden. 1973. Vietnam Savaşı'nın son çırpınışları. Genç adamlar binlerce kilometre uzakta, anlamını kavrayamadıkları bir savaşta ölüyordu. Bob Dylan, Sam Peckinpah'ın *Pat Garrett & Billy the Kid* filmi için bu şarkıyı yazdı — ölmekte olan bir şerif için, rozeti çıkarıp bırakan biri için. Ama şarkı o şeriften çok daha büyük bir şey oldu. Evrensel bir veda imgesi haline geldi.

Beni en çok etkileyen şey şuydu: Dylan çok az şey söyledi. Dört satır, birkaç imge — ve bu kadar. "Mama, take this badge off of me / I can't use it anymore." Rozet artık işe yaramıyor. Ama o rozetin neyi temsil ettiğini Dylan hiç açıklamadı. Çünkü açıklamak zorunda değildi. Her dinleyici o rozeti kendi yüküyle doldurdu. Biri için bir üniformayı, biri için bir ilişkiyi, biri için bir kimliği. Ben de onu kendi yüküme doldurdum.

Bu proje o genişliği dijital bir deneyime çevirme girişimidir: kullanıcıya kendi rozetini tanımlatmak, sonra Dylan'ın sesinden — yapay zeka aracılığıyla yeniden doğmuş haliyle — o rozete bir şiir yazdırmak.

---

## AI Bu Projede Ne Oldu?

Başlangıçta AI'yı bir araç olarak düşünüyordum. Bir hesap makinesi gibi — komut ver, çıktı al. Ama proje ilerledikçe bu ilişki değişti.

Llama 3.3 70B modeline yazdığım sistem prompt'u, sadece teknik bir komut değildi. Dylan'ın 1973'teki zihnine dair bir mektuptu. "Vietnam Savaşı'nın son kışındasın. Karşı kültür hareketi soluklanıyor ama ruhu hâlâ titreşiyor. Batı Amerika'nın tozu, savaşın ağırlığı, geçişin acısı — bunlar senin imgelerinden." Bu prompt'u yazdığımda, ben de o dönemi yeniden yaşadım bir parça.

Model her şiir ürettiğinde, ben onun Dylan gibi konuşup konuşmadığına karar verdim. Kabul ettim ya da reddettim. Yeniden yönlendirdim. Bu süreçte AI bir araçtan fazlasına dönüştü — bir ortak oldu. Bazen benden daha iyi bir dize buldu; bazen klişeye kaçtı ve ben onu düzelttim. Bu diyalog, bu gidip gelme, benim düşündüğümden çok daha yaratıcı bir süreçti.

Suno AI ile ürettiğim müzik için de benzer bir şey geçerli. Bağlamayı kendim çaldım — yavaş, melankolik, minör bir doğaçlama. Ama o melodiyi Suno'ya verip "1973 psychedelic folk rock, puslu, reverblı, sinematik" dediğimde, ortaya çıkan şey ne tamamen benimdi ne de tamamen makinenin. İkimizin arasında bir yerde doğdu. Bu beni şaşırttı. Ve bu şaşkınlık projenin en değerli anıydı.

AI bu projede bir ayna oldu aynı zamanda. Kullanıcıların yazdıklarını işlerken, kendi yazamadıklarımı da düşündüm.

---

## Benim Kapım

Bu projeyi yaparken kaçınmaya çalıştığım bir soru vardı. Ama manifesto dürüst olmayı gerektiriyor, o yüzden yazıyorum.

İlk aşık olduğum kadına veda etmedim. Doğru düzgün, yüzüne bakarak, kelimelerle veda etmedim. Bir gün her şey vardı, bir gün yoktu — ve aradaki sessizlik hiçbir zaman dolmadı. O sessizlik hâlâ orada, bir kapı gibi. Kapalı. Kilitli değil belki, ama açmaya cesaret edemediğim.

Dylan'ın şerifinin rozeti neyse, benim için o veda o. Artık kullanamıyorum onu — ne o günleri ne o hissi ne de o halimi. Ama bırakamıyorum da.

Bu projeyi yaparken kullanıcılara sorduğum soruyu — "Veda edemediğin ne var?" — önce kendime sormak zorunda kaldım. Ve cevabı bulduktan sonra bu proje benim için farklı bir şey ifade etmeye başladı. Bir ödev olmaktan çıktı. Bir hesaplaşma oldu.

Kapıyı tasarlamak bu demekmiş. Önce kendi kapını bulmak.

---

## Teknik Süreç ve Araçlar

Bu eser iki farklı generatif yapay zeka tekniği üzerine inşa edilmiştir:

**AI Teknik 1 — Büyük Dil Modeli (LLM):**
Groq altyapısı üzerinde çalışan Meta Llama 3.3 70B modeli, kullanıcının girdiği kişisel metni alır ve 1973 bağlamıyla derinlemesine hazırlanmış bir sistem prompt'u aracılığıyla Bob Dylan tarzında 4-6 satırlık bir şiire dönüştürür. Prompt engineering bu sürecin kalbidir — modele sadece "Dylan gibi yaz" değil, "1973'te, Vietnam kışında, Pat Garrett'ın tozu içinde yaz" denir.

**AI Teknik 2 — Generatif Ses / Müzik Üretimi:**
Bağlama üzerinde kaydettiğim orijinal bir doğaçlama melodi, Suno AI'ya beslenerek 1973 psychedelic folk rock stilinde enstrümantal bir parçaya dönüştürülmüştür. Bu süreçte melodik kaynak insan elinden, stil ve üretim yapay zekadan gelmiştir. Ortaya çıkan ses, ne salt insan ne de salt makine eseridir.

**Teknik Altyapı:**
- Backend: Python 3.11 + FastAPI — asenkron job sistemi, REST API
- Frontend: Angular 19 — standalone components, signals, glassmorphism UI
- Ses servisi: Dosya pipeline'ı, MP3 serving, job state yönetimi
- Stil: 1973 renk paleti (sepia, amber, rust), film grain overlay, typewriter animasyonu

Tüm kaynak kodlar GitHub reposunda mevcuttur. Her bileşen açıklanabilir ve savunulabilir durumdadır.

---

## Son Söz

Dylan "Knockin' on Heaven's Door"u ölmekte olan bir sheriff için yazdı. Ama o sheriff herkes oldu. Bu projeyi yapan ben oldum. Bu projeyi deneyimleyen sen olacaksın.

Kapına yak. Yaz. Bırak Dylan duysun.

Ve belki, sadece belki, yazarken kendi rozetini de bırakırsın.

---

*Mert Osman Ayhan*
*CSE 358 — Introduction to Artificial Intelligence*
*Spring 2025–2026*
