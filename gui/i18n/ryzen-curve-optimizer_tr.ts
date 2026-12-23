<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="tr_TR">
    <context>
        <name>CoSearchDialog</name>
        <message>
            <source>Ryzen CO Search Assistant (Experimental)</source>
            <translation>Ryzen CO Arama Asistanı (deneysel)</translation>
        </message>
        <message>
            <source>All-core</source>
            <translation>Tüm çekirdekler</translation>
        </message>
        <message>
            <source>Per-core</source>
            <translation>Çekirdek başına</translation>
        </message>
        <message>
            <source>Fast</source>
            <translation>Hızlı</translation>
        </message>
        <message>
            <source>Medium</source>
            <translation>Orta</translation>
        </message>
        <message>
            <source>Long</source>
            <translation>Uzun</translation>
        </message>
        <message>
            <source>Per-core: 24-second probes (12 s steady + all 10 boost/idle patterns), then a 30-minute verification of the whole set at every level.
Fast: 1 probe cycle. Medium: 2 probe cycles. Long: 3 probe cycles.
All-core trials use full 60-second cycles; its confirmation is 1 / 2 / 3 cycles per core and 1 / 2 / 5 all-core cycles.</source>
            <translation>Çekirdek bazlı: 24 saniyelik yoklamalar (12 s sabit + 10 boost/boşta deseninin tamamı), ardından her seviyede tüm setin 30 dakikalık doğrulaması.
Hızlı: 1 yoklama döngüsü. Orta: 2 yoklama döngüsü. Uzun: 3 yoklama döngüsü.
Tüm çekirdek denemeleri tam 60 saniyelik döngüler kullanır; onayı çekirdek başına 1 / 2 / 3 döngü ve 1 / 2 / 5 tüm çekirdek döngüsüdür.</translation>
        </message>
        <message>
            <source>Most negative offset to try. The CPU's own allowed range (ryzen-curve-optimizer-helper) still applies.</source>
            <translation>Denenecek en negatif ofset. İşlemcinin kendi izin verilen aralığı (ryzen-curve-optimizer-helper) yine geçerlidir.</translation>
        </message>
        <message>
            <source>Level:</source>
            <translation>Seviye:</translation>
        </message>
        <message>
            <source>Limit:</source>
            <translation>Alt sınır:</translation>
        </message>
        <message>
            <source>All-core starts here. Enable Refine by 1 to choose the initial step. Per-core uses each core's own Start in the table instead.</source>
            <translation>Tüm çekirdek araması buradan başlar. Başlangıç adımını seçmek için 1 adım hassaslaştır'ı etkinleştirin. Çekirdek başına arama ise tablodaki her çekirdeğin kendi Başlangıç değerini kullanır.</translation>
        </message>
        <message>
            <source>All-core start:</source>
            <translation>All-core başlangıç:</translation>
        </message>
        <message>
            <source>Read how CO Search works</source>
            <translation>CO Araması'nın nasıl çalıştığını okuyun</translation>
        </message>
        <message>
            <source>CO Search README</source>
            <translation>CO Arama Kılavuzu</translation>
        </message>
        <message>
            <source>Finds negative Curve Optimizer offsets with FFT / integer workload and boost/idle transitions. All-core runs 60-second cycles (40 s steady + 20 s transitions) to find one offset for every core, from its Start. Per-core tests one core at a time (the others at stock) from that core's Start (typed in the table, or taken from a saved preset), going more negative by your step; the first failure ends that core and keeps its last passing value, and nothing as negative as the failed value is tried on it again. If a core's Start fails, it climbs back towards stock by the step. A value that crashed the machine is never tried on that core again, in any later search either. Untick a core to leave it at stock. The final per-core set is then verified for 30 minutes with the whole curve applied, single-core loads alternating with all-core loads up to the power limit, and one thread hopping from core to core. The curve is reset to stock when the search ends; the result is saved as a Ryzen Curve profile, not applied. Passing is NOT proof of long-term stability. A hard freeze may still require rebooting: the search can resume after it.</source>
            <translation>FFT / tamsayı iş yükü ve boost/boşta geçişleriyle negatif Curve Optimizer ofsetlerini bulur. Tüm çekirdek modu, her çekirdek için tek bir ofset bulmak üzere kendi Başlangıç değerinden 60 saniyelik döngüler (40 s sabit + 20 s geçiş) çalıştırır. Çekirdek bazlı mod her seferinde tek çekirdeği (diğerleri stokta) o çekirdeğin Başlangıç değerinden (tabloya yazılan ya da kayıtlı bir ön ayardan alınan) test eder ve adımınız kadar daha negatife iner; ilk başarısızlık o çekirdeği bitirir ve son geçen değeri tutar, başarısız değer kadar negatif hiçbir değer o çekirdekte bir daha denenmez. Bir çekirdeğin Başlangıç değeri başarısız olursa adım adım stoka doğru geri çıkar. Makineyi çökerten bir değer o çekirdekte, sonraki aramalarda da, bir daha asla denenmez. Bir çekirdeği stokta bırakmak için işaretini kaldırın. Son çekirdek bazlı set ardından tüm eğri uygulanmış halde 30 dakika doğrulanır; tek çekirdek yükleri güç sınırına kadar tüm çekirdek yükleriyle dönüşümlü çalışır ve tek bir iş parçacığı çekirdekten çekirdeğe atlar. Arama bittiğinde eğri stoka sıfırlanır; sonuç uygulanmaz, bir Ryzen Eğrisi profili olarak kaydedilir. Geçmek uzun vadeli kararlılığın kanıtı DEĞİLDİR. Tam bir donma yine yeniden başlatma gerektirebilir: arama sonrasında devam edebilir.</translation>
        </message>
        <message>
            <source>Search:</source>
            <translation>Arama:</translation>
        </message>
        <message>
            <source>Fill every core's Start from a saved Ryzen Curve profile (per-core values; an all-core value for cores without one; disabled slots are unticked). You can still edit single cores.</source>
            <translation>Tüm çekirdeklerin Start değerini kayıtlı bir Ryzen Curve profilinden doldurur (çekirdek başına değerler; değeri olmayan çekirdeklere all-core değeri; devre dışı slotların işareti kaldırılır). Tek tek çekirdekleri yine düzenleyebilirsiniz.</translation>
        </message>
        <message>
            <source>CO points to go more negative after each passing probe (and back towards stock after a failed Start). Default 1: the result is the exact last passing value. A larger step is faster, but the result can be up to step - 1 points more conservative than the core could hold.</source>
            <translation>Geçen her testten sonra daha negatife (hata veren bir Start'tan sonra ise stock'a doğru) gidilecek CO puanı. Varsayılan 1: sonuç tam olarak son geçen değerdir. Daha büyük adım daha hızlıdır, ama sonuç çekirdeğin kaldırabileceğinden en fazla (adım - 1) puan daha temkinli kalabilir.</translation>
        </message>
        <message>
            <source>Apply to next trials</source>
            <translation>Sonraki testlere uygula</translation>
        </message>
        <message>
            <source>You can change the step during an active per-core search. It affects only future candidates, never the test already running or stored reboot exclusions.</source>
            <translation>Adımı çalışan bir çekirdek başına aramada değiştirebilirsiniz. Yalnızca sonraki adayları etkiler; çalışan testi ve kayıtlı reboot yasaklarını asla etkilemez.</translation>
        </message>
        <message>
            <source>Preset:</source>
            <translation>Ön ayar:</translation>
        </message>
        <message>
            <source>Step:</source>
            <translation>Adım:</translation>
        </message>
        <message>
            <source>Refine by 1</source>
            <translation>1 adım hassaslaştır</translation>
        </message>
        <message>
            <source>All-core uses the selected step until a failure, then probes individual points inside the safe bracket. Off keeps the original five-point walk.</source>
            <translation>Tüm çekirdek araması, bir hata olana kadar seçilen adımı kullanır; sonra güvenli aralığın içindeki tek tek noktaları dener. Kapalıyken özgün beş noktalı yürüyüş korunur.</translation>
        </message>
        <message>
            <source>Repeat confirmation until unchecked (500 ms between loads)</source>
            <translation>İşaret kaldırılana kadar doğrulamayı tekrarla (yükler arasında 500 ms)</translation>
        </message>
        <message>
            <source>Choose before starting: it needs a stock measurement first. Uncheck to finish after the current round. Stop cancels and resets the curve.</source>
            <translation>Başlatmadan önce seçin: önce stok ölçümü gerekir. Geçerli turdan sonra bitirmek için işareti kaldırın. Durdur, işlemi iptal eder ve eğriyi sıfırlar.</translation>
        </message>
        <message>
            <source>Search controls:</source>
            <translation>Arama denetimleri:</translation>
        </message>
        <message>
            <source>Stability:</source>
            <translation>Kararlılık:</translation>
        </message>
        <message>
            <source>Optional: your own stress command, for example mprime -t</source>
            <translation>İsteğe bağlı: kendi stres komutunuz, örneğin mprime -t</translation>
        </message>
        <message>
            <source>Runs as you, never as root, at the end of every verification round with the whole curve applied. It passes when it
is still running after this time (Ryzen Curve Optimizer then ends it) or exits with code 0. Another exit code, a crash
or a Prime95 error message is a failure: every undervolted core backs off by 1. No shell is used; for shell
syntax or a working folder write sh -c "cd ~/folder &amp;&amp; ./program".</source>
            <translation>Her doğrulama turunun sonunda, eğrinin tamamı uygulanmışken, root olarak değil sizin kullanıcınızla çalışır. Bu sürenin
sonunda hâlâ çalışıyorsa (Ryzen Curve Optimizer o zaman durdurur) veya 0 koduyla çıkarsa geçer. Başka bir çıkış kodu, çökme
veya Prime95 hata iletisi başarısızlıktır: undervolt uygulanan her çekirdek 1 adım geri çekilir. Kabuk kullanılmaz;
kabuk sözdizimi veya çalışma klasörü için sh -c "cd ~/klasör &amp;&amp; ./program" yazın.</translation>
        </message>
        <message>
            <source> min</source>
            <translation> dk</translation>
        </message>
        <message>
            <source>Own test:</source>
            <translation>Kendi testiniz:</translation>
        </message>
        <message>
            <source>Scene applied for the search: set it to the power level you will use every day, since the
offsets a CPU holds depend on the clocks and temperatures that level gives. Scenes that apply
a CPU curve profile are not offered. The previous scene is applied again afterwards.</source>
            <translation>Arama için uygulanan sahne: bunu her gün kullanacağınız güç seviyesine ayarlayın, çünkü
bir işlemcinin tutabildiği ofsetler o seviyenin verdiği saat hızlarına ve sıcaklıklara bağlıdır. İşlemci
eğri profili uygulayan sahneler sunulmaz. Önceki sahne sonrasında yeniden uygulanır.</translation>
        </message>
        <message>
            <source>CO search scene:</source>
            <translation>CO arama sahnesi:</translation>
        </message>
        <message>
            <source>Completed search cores</source>
            <translation>Araması tamamlanan çekirdekler</translation>
        </message>
        <message>
            <source>Core search: %v / %m</source>
            <translation>Çekirdek araması: %v / %m</translation>
        </message>
        <message>
            <source>Save result as profile…</source>
            <translation>Sonucu profil olarak kaydet…</translation>
        </message>
        <message>
            <source>Save the table's Result column as a named Ryzen Curve profile. It is listed under Ryzen Curve and in Preset here. A search that did not finish its verification is saved as not verified.</source>
            <translation>Tablodaki Sonuç sütununu isimli bir Ryzen Curve profili olarak kaydeder. Ryzen Curve'de ve buradaki Preset listesinde görünür. Doğrulamasını bitirmemiş bir arama 'doğrulanmadı' olarak kaydedilir.</translation>
        </message>
        <message>
            <source>Use result as Start</source>
            <translation>Sonucu Start'a yükle</translation>
        </message>
        <message>
            <source>Copy the Result column into the Start column (per-core), to continue from it in the next search.</source>
            <translation>Sonuç sütununu Start sütununa kopyalar (çekirdek başına); sonraki arama oradan devam eder.</translation>
        </message>
        <message>
            <source>Verify a profile…</source>
            <translation>Profil doğrula…</translation>
        </message>
        <message>
            <source>Run only the 30-minute verification (per-core profile) or the confirmation (all-core) on a saved Ryzen Curve profile, without searching: after a BIOS update, or when the weather got warmer. A failing core backs off as in a search; the result is saved as a new profile.</source>
            <translation>Kayıtlı bir Ryzen Eğrisi profilinde arama yapmadan yalnızca 30 dakikalık doğrulamayı (çekirdek bazlı profil) veya onayı (tüm çekirdek) çalıştırır: bir BIOS güncellemesinden sonra ya da havalar ısındığında. Başarısız olan çekirdek aramadaki gibi geri çekilir; sonuç yeni bir profil olarak kaydedilir.</translation>
        </message>
        <message>
            <source>Crash guards…</source>
            <translation>Crash korumaları…</translation>
        </message>
        <message>
            <source>Values that crashed this machine are never tested again on that core. List them, with the BIOS they were recorded under, and remove ones you no longer trust (e.g. after a BIOS update).</source>
            <translation>Bu makineyi çökerten değerler o çekirdekte bir daha test edilmez. Kaydedildikleri BIOS ile birlikte listeleyin ve artık güvenmediklerinizi kaldırın (ör. bir BIOS güncellemesinden sonra).</translation>
        </message>
        <message>
            <source>Start search</source>
            <translation>Aramayı başlat</translation>
        </message>
        <message>
            <source>Stop and reset</source>
            <translation>Durdur ve sıfırla</translation>
        </message>
        <message>
            <source>Resume benchmark</source>
            <translation>Ölçüme devam et</translation>
        </message>
        <message>
            <source>CCD overview</source>
            <translation>CCD görünümü</translation>
        </message>
        <message>
            <source>Trial history…</source>
            <translation>Deneme geçmişi…</translation>
        </message>
        <message>
            <source>Session archive…</source>
            <translation>Oturum arşivi…</translation>
        </message>
        <message>
            <source>Not started. The current CPU curve must be stock.</source>
            <translation>Başlatılmadı. Mevcut CPU eğrisi stok ayarda olmalı.</translation>
        </message>
        <message>
            <source>Core</source>
            <translation>Çekirdek</translation>
        </message>
        <message>
            <source>Start</source>
            <translation>Start</translation>
        </message>
        <message>
            <source>Result</source>
            <translation>Sonuç</translation>
        </message>
        <message>
            <source>Status</source>
            <translation>Durum</translation>
        </message>
        <message>
            <source>Notes</source>
            <translation>Notlar</translation>
        </message>
        <message>
            <source>Per-core: Start is the core's first probe (0 = one step below stock). Untick a core to leave it at stock (0) for the whole search and in the saved result.</source>
            <translation>Çekirdek başına: Start, çekirdeğin ilk test değeridir (0 = stock'un bir adım altı). Bir çekirdeğin işaretini kaldırırsanız arama boyunca ve kaydedilen sonuçta stock (0) kalır.</translation>
        </message>
        <message>
            <source>CO search activity log</source>
            <translation>CO Search işlem günlüğü</translation>
        </message>
        <message>
            <source>Scene or game tuning ownership changed; cancelling search.</source>
            <translation>Sahne veya oyun ayarı sahipliği değişti; arama iptal ediliyor.</translation>
        </message>
        <message>
            <source>CPU curve was changed externally during this trial; cancelling.</source>
            <translation>İşlemci eğrisi bu deneme sırasında dışarıdan değiştirildi; iptal ediliyor.</translation>
        </message>
        <message>
            <source>CPU test exceeded safety timeout; terminating.</source>
            <translation>İşlemci testi güvenlik zaman aşımını aştı; sonlandırılıyor.</translation>
        </message>
        <message>
            <source>Trial %1 · %2 / %3 cores done · %4 h %5 min elapsed</source>
            <translation>Deneme %1 · %2 / %3 çekirdek tamamlandı · %4 sa %5 dk geçti</translation>
        </message>
        <message>
            <source>error-free for %1 h %2 min</source>
            <translation>%1 sa %2 dk hatasız</translation>
        </message>
        <message>
            <source>Benchmark paused.</source>
            <translation>Ölçüm duraklatıldı.</translation>
        </message>
        <message>
            <source>Remaining time unknown during preparation, result checks, cancellation or restoration.</source>
            <translation>Hazırlık, sonuç kontrolü, iptal veya geri yükleme sırasında kalan süre bilinmiyor.</translation>
        </message>
        <message>
            <source>Planned test time elapsed; waiting for the actual result. Remaining time unknown.</source>
            <translation>Planlanan test süresi doldu; gerçek sonuç bekleniyor. Kalan süre bilinmiyor.</translation>
        </message>
        <message>
            <source>Current trial planned load remaining: %1</source>
            <translation>Mevcut denemede kalan planlı yük süresi: %1</translation>
        </message>
        <message>
            <source>If current and later trials pass: %1</source>
            <translation>Mevcut ve sonraki denemeler geçerse: %1</translation>
        </message>
        <message>
            <source>If current trial fails and later trials pass: %1</source>
            <translation>Mevcut deneme başarısız olur, sonrakiler geçerse: %1</translation>
        </message>
        <message>
            <source>Conditional estimates only. Retries, helper latency and restoration are unknown.</source>
            <translation>Yalnızca koşullu tahminler. Tekrarlar, yardımcı program gecikmesi ve geri yükleme süreleri bilinmiyor.</translation>
        </message>
        <message>
            <source>Roughly %1 h %2 min for %3 cores (depends on where the offsets fail).</source>
            <translation>%3 çekirdek için tahminen %1 saat %2 dakika (kararsızlık sınırına göre değişir).</translation>
        </message>
        <message>
            <source>Changing steps is only available while a candidate is pending.</source>
            <translation>Adımlar yalnızca bir aday test edilirken değiştirilebilir.</translation>
        </message>
        <message>
            <source>Could not save updated CO steps; previous safe tuning retained.</source>
            <translation>Güncel CO adımları kaydedilemedi; önceki ayarlar korundu.</translation>
        </message>
        <message>
            <source>Updated future per-core trials: step %1. Current test unchanged.</source>
            <translation>Sonraki çekirdek testleri güncellendi: adım %1. Çalışan test değişmedi.</translation>
        </message>
        <message>
            <source>(manual: edit Start in the table)</source>
            <translation>(elle: Start değerlerini tabloda düzenleyin)</translation>
        </message>
        <message>
            <source>Preset '%1' could not be read; the Start values were not changed.</source>
            <translation>'%1' preset'i okunamadı; Start değerleri değiştirilmedi.</translation>
        </message>
        <message>
            <source>Preset '%1' loaded into the Start column.</source>
            <translation>'%1' preset'i Start sütununa yüklendi.</translation>
        </message>
        <message>
            <source>No per-core value, all-core value %1 used: %2</source>
            <translation>Çekirdek değeri yok, all-core değeri %1 kullanıldı: %2</translation>
        </message>
        <message>
            <source>No value in the preset, starting one step below stock: %1</source>
            <translation>Preset'te değer yok, stock'un bir adım altından başlanacak: %1</translation>
        </message>
        <message>
            <source>Positive offsets start at 0: %1</source>
            <translation>Pozitif değerler 0'dan başlar: %1</translation>
        </message>
        <message>
            <source>Disabled in the preset, unticked (stay at stock): %1</source>
            <translation>Preset'te devre dışı, işareti kaldırıldı (stock kalır): %1</translation>
        </message>
        <message>
            <source>(keep the current settings)</source>
            <translation>(mevcut ayarları koru)</translation>
        </message>
        <message>
            <source>On battery</source>
            <translation>Pilde</translation>
        </message>
        <message>
            <source>Connect the charger first. CO Search runs on AC power only.</source>
            <translation>Önce şarj cihazını takın. CO Arama yalnızca AC güçte çalışır.</translation>
        </message>
        <message>
            <source>Search locked</source>
            <translation>Arama kilitli</translation>
        </message>
        <message>
            <source>A CPU curve helper is still running. Wait for it to exit before starting or resuming.</source>
            <translation>Bir CPU eğrisi yardımcısı hâlâ çalışıyor. Başlatmadan veya sürdürmeden önce sonlanmasını bekleyin.</translation>
        </message>
        <message>
            <source>Own test</source>
            <translation>Kendi testiniz</translation>
        </message>
        <message>
            <source>Your own test never runs as root: clear it, or start Ryzen Curve Optimizer as your user.</source>
            <translation>Kendi testiniz root olarak çalıştırılmaz: komutu silin veya uygulamayı kendi kullanıcınızla başlatın.</translation>
        </message>
        <message>
            <source>'%1' was not found or cannot be run. Correct or clear your own test.</source>
            <translation>'%1' bulunamadı veya çalıştırılamıyor. Kendi testinizi düzeltin veya boş bırakın.</translation>
        </message>
        <message>
            <source>Missing tools</source>
            <translation>Eksik araçlar</translation>
        </message>
        <message>
            <source>Install ryzen-cpustress and ryzen-curve-optimizer-helper first.</source>
            <translation>Önce ryzen-cpustress ve ryzen-curve-optimizer-helper kurun.</translation>
        </message>
        <message>
            <source>Checking CPU stress tool capabilities…</source>
            <translation>CPU stres aracı yetenekleri kontrol ediliyor…</translation>
        </message>
        <message>
            <source>CPU stress tool capability check cancelled.</source>
            <translation>CPU stres aracı yetenek kontrolü iptal edildi.</translation>
        </message>
        <message>
            <source>Outdated ryzen-cpustress</source>
            <translation>ryzen-cpustress güncel değil</translation>
        </message>
        <message>
            <source>The CPU stress tool did not return the loads this version needs (power, hop). Check that it matches this Ryzen Curve Optimizer version.</source>
            <translation>CPU stres aracı bu sürümün ihtiyaç duyduğu yükleri (power, hop) döndürmedi. Bu Ryzen Curve Optimizer sürümüyle uyumlu olduğunu kontrol edin.</translation>
        </message>
        <message>
            <source>CPU not supported</source>
            <translation>CPU desteklenmiyor</translation>
        </message>
        <message>
            <source>This CPU has no AVX2 / FMA, which the verification's power load needs.</source>
            <translation>Bu CPU'da doğrulamanın power yükü için gereken AVX2 / FMA yok.</translation>
        </message>
        <message>
            <source>CO Search — Trial History</source>
            <translation>CO Search — Deneme Geçmişi</translation>
        </message>
        <message>
            <source>Snapshot: %1 recorded trials, %2 suspected reboots. Passing a trial is not proof of long-term stability.</source>
            <translation>Anlık görüntü: %1 kayıtlı deneme, %2 şüpheli yeniden başlatma. Bir denemeyi geçmek uzun süreli stabilitenin kanıtı değildir.</translation>
        </message>
        <message>
            <source>Filter by core, candidate, result or evidence…</source>
            <translation>Çekirdek, aday, sonuç veya kanıta göre filtrele…</translation>
        </message>
        <message>
            <source>Time</source>
            <translation>Zaman</translation>
        </message>
        <message>
            <source>Candidate</source>
            <translation>Aday</translation>
        </message>
        <message>
            <source>Evidence</source>
            <translation>Kanıt</translation>
        </message>
        <message>
            <source>Whole curve / unknown</source>
            <translation>Tüm eğri / bilinmiyor</translation>
        </message>
        <message>
            <source>Passed</source>
            <translation>Başarılı</translation>
        </message>
        <message>
            <source>Failed / interrupted</source>
            <translation>Başarısız / kesintiye uğradı</translation>
        </message>
        <message>
            <source>CCD Evidence and Decision Timeline</source>
            <translation>CCD Kanıtı ve Karar Zaman Çizelgesi</translation>
        </message>
        <message>
            <source>Session archive</source>
            <translation>Oturum arşivi</translation>
        </message>
        <message>
            <source>The archive is unreadable, oversized or incompatible.</source>
            <translation>Arşiv okunamıyor, boyut sınırını aşıyor veya uyumsuz.</translation>
        </message>
        <message>
            <source>Historical evidence only. A completed search is not proof of long-term stability. Legacy sessions may lack physical topology.</source>
            <translation>Yalnızca geçmiş kanıtlar. Tamamlanan arama uzun süreli kararlılığı kanıtlamaz. Eski oturumlarda fiziksel topoloji eksik olabilir.</translation>
        </message>
        <message>
            <source>Filter CCD, core or candidate…</source>
            <translation>CCD, çekirdek veya adayı filtrele…</translation>
        </message>
        <message>
            <source>CCD</source>
            <translation>CCD</translation>
        </message>
        <message>
            <source>Logical CPUs</source>
            <translation>Mantıksal CPU’lar</translation>
        </message>
        <message>
            <source>CO</source>
            <translation>CO</translation>
        </message>
        <message>
            <source>Walk state</source>
            <translation>Arama durumu</translation>
        </message>
        <message>
            <source>Last failed</source>
            <translation>Son başarısız değer</translation>
        </message>
        <message>
            <source>Completed</source>
            <translation>Tamamlandı</translation>
        </message>
        <message>
            <source>Incomplete</source>
            <translation>Tamamlanmadı</translation>
        </message>
        <message>
            <source>No saved sessions.</source>
            <translation>Kayıtlı oturum yok.</translation>
        </message>
        <message>
            <source>Unknown</source>
            <translation>Bilinmiyor</translation>
        </message>
        <message>
            <source>Excluded</source>
            <translation>Hariç</translation>
        </message>
        <message>
            <source>Walk completed</source>
            <translation>Arama tamamlandı</translation>
        </message>
        <message>
            <source>Boot: %1
BIOS: %2
Reset confirmed: %3
Trials retained: %4 · omitted: %5
%6</source>
            <translation>Açılış: %1
BIOS: %2
Sıfırlama doğrulandı: %3
Saklanan denemeler: %4 · çıkarılan: %5
%6</translation>
        </message>
        <message>
            <source>Yes</source>
            <translation>Evet</translation>
        </message>
        <message>
            <source>No / unknown</source>
            <translation>Hayır / bilinmiyor</translation>
        </message>
        <message>
            <source>Whole-curve verification passed: %1</source>
            <translation>Tüm eğri doğrulaması başarılı: %1</translation>
        </message>
        <message>
            <source>Export selected session…</source>
            <translation>Seçili oturumu dışa aktar…</translation>
        </message>
        <message>
            <source>Delete selected session…</source>
            <translation>Seçili oturumu sil…</translation>
        </message>
        <message>
            <source>Compare sessions…</source>
            <translation>Oturumları karşılaştır…</translation>
        </message>
        <message>
            <source>Historical logs may contain private system details. Export this frozen record?</source>
            <translation>Geçmiş günlükler özel sistem bilgileri içerebilir. Bu sabit kaydı dışa aktar?</translation>
        </message>
        <message>
            <source>Choose a new export file outside Ryzen Curve Optimizer state.</source>
            <translation>Ryzen Curve Optimizer durum dizini dışında yeni bir dışa aktarma dosyası seç.</translation>
        </message>
        <message>
            <source>Unexpected reboots: %1</source>
            <translation>Beklenmeyen yeniden başlatmalar: %1</translation>
        </message>
        <message>
            <source>Verification passed: %1</source>
            <translation>Doğrulama geçti: %1</translation>
        </message>
        <message>
            <source>No</source>
            <translation>Hayır</translation>
        </message>
        <message>
            <source>Stock reset confirmed: %1</source>
            <translation>Varsayılana sıfırlama doğrulandı: %1</translation>
        </message>
        <message>
            <source>Interrupted</source>
            <translation>Kesildi</translation>
        </message>
        <message>
            <source>Pass</source>
            <translation>Geçti</translation>
        </message>
        <message>
            <source>Fail</source>
            <translation>Başarısız</translation>
        </message>
        <message>
            <source>XML export failed.</source>
            <translation>XML dışa aktarma başarısız oldu.</translation>
        </message>
        <message>
            <source>Could not export session.</source>
            <translation>Oturum dışa aktarılamadı.</translation>
        </message>
        <message>
            <source>Delete this historical session only? The recovery journal and crash guards are not changed.</source>
            <translation>Yalnız bu geçmiş oturum silinsin mi? Kurtarma günlüğü ve çökme korumaları değişmez.</translation>
        </message>
        <message>
            <source>Archive changed or could not be saved. Reopen the archive.</source>
            <translation>Arşiv değişti veya kaydedilemedi. Arşivi yeniden aç.</translation>
        </message>
        <message>
            <source>excluded (stock)</source>
            <translation>test dışı (stock)</translation>
        </message>
        <message>
            <source>testing %1</source>
            <translation>test ediliyor: %1</translation>
        </message>
        <message>
            <source>30-minute verification</source>
            <translation>30 dakikalık doğrulama</translation>
        </message>
        <message>
            <source>done: %1 passed, %2 failed</source>
            <translation>bitti: %1 geçti, %2 hata verdi</translation>
        </message>
        <message>
            <source>done: %1</source>
            <translation>bitti: %1</translation>
        </message>
        <message>
            <source>start failed, climbing; never %1 or below</source>
            <translation>start hata verdi, yukarı çıkılıyor; %1 ve altı asla</translation>
        </message>
        <message>
            <source>searching, never %1 or below</source>
            <translation>aranıyor; %1 ve altı asla</translation>
        </message>
        <message>
            <source>searching</source>
            <translation>aranıyor</translation>
        </message>
        <message>
            <source>crash guard: never %1 or below</source>
            <translation>crash koruması: %1 ve altı asla</translation>
        </message>
        <message>
            <source>low boost %1/%2 MHz</source>
            <translation>düşük boost %1/%2 MHz</translation>
        </message>
        <message>
            <source>perf %1 %</source>
            <translation>performans %1 %</translation>
        </message>
        <message>
            <source>CPPC: test longer</source>
            <translation>CPPC: daha uzun test edin</translation>
        </message>
        <message>
            <source>low boost: never ran near its rated clock while tested alone, so its pass is weaker evidence.
perf below %1 %: slower than at stock (clock stretching or lower boost).
CPPC: deeper than every lower-ranked core, unusual for a top core.</source>
            <translation>düşük boost: tek başına test edilirken nominal saat hızına hiç yaklaşmadı, bu yüzden geçmesi daha zayıf bir kanıttır.
performans %1 % altında: stoktakinden yavaş (saat esnemesi ya da daha düşük boost).
CPPC: daha düşük sıralı her çekirdekten daha derinde; en iyi çekirdek için olağan dışı.</translation>
        </message>
        <message>
            <source>CPPC rank %1 (higher = better core)</source>
            <translation>CPPC sırası %1 (yüksek = daha iyi çekirdek)</translation>
        </message>
        <message>
            <source>Tried: %1</source>
            <translation>Denenen: %1</translation>
        </message>
        <message>
            <source>CCD %1</source>
            <translation>CCD %1</translation>
        </message>
        <message>
            <source>Core %1: %2</source>
            <translation>Çekirdek %1: %2</translation>
        </message>
        <message>
            <source>Testing</source>
            <translation>Test ediliyor</translation>
        </message>
        <message>
            <source>Search done</source>
            <translation>Arama bitti</translation>
        </message>
        <message>
            <source>No per-core result</source>
            <translation>Çekirdek bazlı sonuç yok</translation>
        </message>
        <message>
            <source>Guarded</source>
            <translation>Koruma altında</translation>
        </message>
        <message>
            <source>Backtracking</source>
            <translation>Geri adım</translation>
        </message>
        <message>
            <source>Verifying</source>
            <translation>Doğrulanıyor</translation>
        </message>
        <message>
            <source>Searching</source>
            <translation>Aranıyor</translation>
        </message>
        <message>
            <source>Reset the CPU curve to stock and end game sessions before searching. Existing offsets must not be overwritten.</source>
            <translation>Aramadan önce işlemci eğrisini stoka sıfırlayın ve oyun oturumlarını bitirin. Mevcut ofsetlerin üzerine yazılmamalıdır.</translation>
        </message>
        <message>
            <source>Cannot verify stock state</source>
            <translation>Stok durum doğrulanamıyor</translation>
        </message>
        <message>
            <source>Use Ryzen Curve → Reset Curve Optimizer first. The helper must record a stock curve before this search.</source>
            <translation>Önce Ryzen Eğrisi → Curve Optimizer’ı Sıfırla seçeneğini kullanın. Aramadan önce yardımcı programın varsayılan eğriyi kaydetmesi gerekir.</translation>
        </message>
        <message>
            <source>Core slots cannot be matched</source>
            <translation>Çekirdek yuvaları eşleştirilemiyor</translation>
        </message>
        <message>
            <source>CCD parked</source>
            <translation>CCD park edilmiş</translation>
        </message>
        <message>
            <source>A CCD is parked by Optimizations: its cores cannot be tested alone. Unpark it first.</source>
            <translation>Bir CCD Optimizasyonlar tarafından park edilmiş: çekirdekleri tek başına test edilemez. Önce parktan çıkarın.</translation>
        </message>
        <message>
            <source>Topology</source>
            <translation>Topoloji</translation>
        </message>
        <message>
            <source>No CPU cores detected.</source>
            <translation>İşlemci çekirdeği algılanmadı.</translation>
        </message>
        <message>
            <source>No cores to test</source>
            <translation>Test edilecek çekirdek yok</translation>
        </message>
        <message>
            <source>Every core is unticked. Tick at least one core to search.</source>
            <translation>Tüm çekirdeklerin işareti kaldırılmış. Arama için en az bir çekirdeği işaretleyin.</translation>
        </message>
        <message>
            <source>Risk of a system crash</source>
            <translation>Sistemin çökme riski</translation>
        </message>
        <message>
            <source>Undervolting may freeze or reboot the system. No applications can be protected against a hard lockup. The assistant resets the CPU curve when it can, but it cannot restore unsaved offsets. CO Search has no custom temperature cutoff; the CPU's own firmware thermal management remains active. This search takes roughly %1 h %2 min. Continue?</source>
            <translation>Undervolt sistemi dondurabilir veya yeniden başlatabilir. Hiçbir uygulama tam bir kilitlenmeye karşı korunamaz. Yardımcı, yapabildiğinde işlemci eğrisini sıfırlar, ancak kaydedilmemiş ofsetleri geri getiremez. CO Search'ün özel bir sıcaklık kesme sınırı yoktur; işlemcinin kendi firmware ısıl yönetimi etkin kalır. Bu arama yaklaşık %1 sa %2 dk sürer. Devam edilsin mi?</translation>
        </message>
        <message>
            <source>CO crash guard corrupted</source>
            <translation>CO crash koruması bozuk</translation>
        </message>
        <message>
            <source>The recorded unsafe CO offsets cannot be read. Search is blocked rather than retrying a known crash value.</source>
            <translation>Kaydedilen güvensiz CO ofsetleri okunamıyor. Bilinen bir çökme değerini yeniden denemek yerine arama engellendi.</translation>
        </message>
        <message>
            <source>CCD%1 / %2: Start %3 is past the limit; it starts at %4.</source>
            <translation>CCD%1 / %2: Start %3 limitin ötesinde; %4 değerinden başlanacak.</translation>
        </message>
        <message>
            <source>Starts (typed): %1</source>
            <translation>Başlangıçlar (elle): %1</translation>
        </message>
        <message>
            <source>Starts (preset '%1'): %2</source>
            <translation>Başlangıçlar ('%1' preset'i): %2</translation>
        </message>
        <message>
            <source>CCD%1 / %2 excluded: stays at stock.</source>
            <translation>CCD%1 / %2 test dışı: stock kalır.</translation>
        </message>
        <message>
            <source>Crash guard: CCD%1 / %2 is never tested at %3 or below.</source>
            <translation>Crash koruması: CCD%1 / %2 asla %3 veya altında test edilmez.</translation>
        </message>
        <message>
            <source>Crash guard: all-core is never tested at %1 or below.</source>
            <translation>Crash koruması: all-core asla %1 veya altında test edilmez.</translation>
        </message>
        <message>
            <source>Crash guards recorded under another BIOS (now %1): %2. They still apply; Crash guards… can remove them.</source>
            <translation>Başka bir BIOS altında kaydedilmiş crash korumaları (şimdi %1): %2. Hâlâ geçerlidir; Crash korumaları… ile kaldırılabilirler.</translation>
        </message>
        <message>
            <source>Verify a profile</source>
            <translation>Profil doğrula</translation>
        </message>
        <message>
            <source>No saved Ryzen Curve profiles.</source>
            <translation>Kayıtlı Ryzen Eğrisi profili yok.</translation>
        </message>
        <message>
            <source>Profile to verify:</source>
            <translation>Doğrulanacak profil:</translation>
        </message>
        <message>
            <source>Profile '%1' could not be read.</source>
            <translation>'%1' profili okunamadı.</translation>
        </message>
        <message>
            <source>Profile '%1' has no offsets.</source>
            <translation>'%1' profilinde ofset yok.</translation>
        </message>
        <message>
            <source>Profile '%1' holds offsets outside -50…0 (%2). Only negative offsets down to -50 can be verified; the profile is not changed.</source>
            <translation>'%1' profili -50…0 dışında ofsetler içeriyor (%2). Yalnızca -50'ye kadar negatif ofsetler doğrulanabilir; profil değiştirilmez.</translation>
        </message>
        <message>
            <source>The recorded unsafe CO offsets cannot be read. Verification is blocked rather than retrying a known crash value.</source>
            <translation>Kaydedilen güvensiz CO ofsetleri okunamıyor. Bilinen bir çökme değerini yeniden denemek yerine doğrulama engellendi.</translation>
        </message>
        <message>
            <source>CCD%1/%2 %3 (crashed at %4)</source>
            <translation>CCD%1/%2 %3 (%4 değerinde çöktü)</translation>
        </message>
        <message>
            <source>all-core %1 (crashed at %2)</source>
            <translation>tüm çekirdek %1 (%2 değerinde çöktü)</translation>
        </message>
        <message>
            <source>These values are at or below a recorded crash on that core, so they are not applied: %1.

Make them less negative, or remove the guard under Crash guards… if you no longer trust it.</source>
            <translation>Bu değerler o çekirdekte kaydedilmiş bir çökmenin seviyesinde veya altında, bu yüzden uygulanmazlar: %1.

Daha az negatif yapın ya da artık güvenmiyorsanız korumayı Crash korumaları… altından kaldırın.</translation>
        </message>
        <message>
            <source>Every core of '%1' is at stock: nothing to verify.</source>
            <translation>'%1' profilinin her çekirdeği stokta: doğrulanacak bir şey yok.</translation>
        </message>
        <message>
            <source>The profile's values cannot be verified.</source>
            <translation>Profilin değerleri doğrulanamıyor.</translation>
        </message>
        <message>
            <source>Verifying '%1' applies its offsets under load for about %2 min (longer if a core has to back off). Undervolting may freeze or reboot the system; the curve is reset to stock afterwards. Continue?</source>
            <translation>'%1' doğrulaması ofsetlerini yaklaşık %2 dk yük altında uygular (bir çekirdek geri çekilmek zorunda kalırsa daha uzun). Undervolt sistemi dondurabilir veya yeniden başlatabilir; eğri sonrasında stoka sıfırlanır. Devam edilsin mi?</translation>
        </message>
        <message>
            <source>Its Curve Shaper, iGPU and PBO / DPTC settings are not applied here and not copied to the new profile.</source>
            <translation>Curve Shaper, iGPU ve PBO / DPTC ayarları burada uygulanmaz ve yeni profile kopyalanmaz.</translation>
        </message>
        <message>
            <source>Recovery journal or crash guards changed during review. Reopen the preview.</source>
            <translation>İnceleme sırasında kurtarma günlüğü veya çökme korumaları değişti. Önizlemeyi yeniden aç.</translation>
        </message>
        <message>
            <source>Verifying profile '%1': %2</source>
            <translation>'%1' profili doğrulanıyor: %2</translation>
        </message>
        <message>
            <source>The crash guard file cannot be read; it is left unchanged.</source>
            <translation>Crash koruma dosyası okunamıyor; değiştirilmeden bırakıldı.</translation>
        </message>
        <message>
            <source>Crash Guards</source>
            <translation>Çökme Koruma Değerleri</translation>
        </message>
        <message>
            <source>No crash guards are recorded.</source>
            <translation>Kayıtlı crash koruması yok.</translation>
        </message>
        <message>
            <source>Each row is a value that crashed this machine while that core was tested alone: it and every more negative value are never tried on that core again. BIOS is the one the crash happened under (empty: recorded before the app kept it); current BIOS: %1.</source>
            <translation>Her satır, o çekirdek tek başına test edilirken bu bilgisayarı çökerten bir değerdir: o değer ve daha negatif olanlar o çekirdekte bir daha denenmez. BIOS, çökmenin yaşandığı sürümdür (boş: uygulama bunu saklamaya başlamadan önce kaydedildi); şu anki BIOS: %1.</translation>
        </message>
        <message>
            <source>"All cores" is an all-core offset that crashed this machine: all-core searches never go to it or below.</source>
            <translation>"Tüm çekirdekler", bu makineyi çökerten bir tüm çekirdek ofsetidir: tüm çekirdek aramaları bu değere veya altına asla inmez.</translation>
        </message>
        <message>
            <source>Never at or below</source>
            <translation>Asla bu değer veya altı</translation>
        </message>
        <message>
            <source>BIOS</source>
            <translation>BIOS</translation>
        </message>
        <message>
            <source>All cores (all-core search)</source>
            <translation>Tüm çekirdekler (tüm çekirdek araması)</translation>
        </message>
        <message>
            <source>Remove selected</source>
            <translation>Seçileni kaldır</translation>
        </message>
        <message>
            <source>Remove crash guards</source>
            <translation>Crash korumalarını kaldır</translation>
        </message>
        <message>
            <source>Remove %1 guard(s)? A later search may then try values that crashed this machine before.</source>
            <translation>%1 koruma kaldırılsın mı? Sonraki bir arama bu makineyi daha önce çökerten değerleri deneyebilir.</translation>
        </message>
        <message>
            <source>Could not write the crash guard file; nothing was removed.</source>
            <translation>Crash koruma dosyası yazılamadı; hiçbir şey kaldırılmadı.</translation>
        </message>
        <message>
            <source>Crash guards removed: %1</source>
            <translation>Kaldırılan crash korumaları: %1</translation>
        </message>
        <message>
            <source>Could not remove the all-core crash guard file.</source>
            <translation>Tüm çekirdek crash koruma dosyası kaldırılamadı.</translation>
        </message>
        <message>
            <source>all-core %1</source>
            <translation>tüm çekirdek %1</translation>
        </message>
        <message>
            <source>Measuring single-core throughput at stock, to compare with the found curve…</source>
            <translation>Bulunan eğriyle karşılaştırmak için stokta tek çekirdek iş hacmi ölçülüyor…</translation>
        </message>
        <message>
            <source>The stock throughput run did not complete; no clock-stretch comparison.</source>
            <translation>Stok iş hacmi çalıştırması tamamlanmadı; saat esnemesi karşılaştırması yok.</translation>
        </message>
        <message>
            <source>No throughput values to compare.</source>
            <translation>Karşılaştırılacak iş hacmi değeri yok.</translation>
        </message>
        <message>
            <source>Clock-stretch check: no single-core throughput loss against stock (%1 % … %2 %).</source>
            <translation>Saat esnemesi kontrolü: stoka göre tek çekirdek iş hacmi kaybı yok (%1 % … %2 %).</translation>
        </message>
        <message>
            <source>Clock-stretch check: lower throughput than at stock on %1. Clock stretching or a lower boost at that offset: 1-2 points less negative there may be faster.</source>
            <translation>Saat esnemesi kontrolü: %1 üzerinde stoktakinden düşük iş hacmi. O ofsette saat esnemesi veya daha düşük boost var: orada 1-2 puan daha az negatif daha hızlı olabilir.</translation>
        </message>
        <message>
            <source>The power profile changed. Set it back to &quot;%1&quot; and select Resume benchmark to repeat the interrupted measurement.</source>
            <translation>Güç profili değişti. Yarım kalan ölçümü tekrarlamak için profili yeniden &quot;%1&quot; yapıp Ölçüme devam et düğmesini seçin.</translation>
        </message>
        <message>
            <source>Benchmark paused. Reconnect the charger and select Resume benchmark.</source>
            <translation>Ölçüm duraklatıldı. Şarj cihazını yeniden takın ve Ölçüme devam et düğmesini seçin.</translation>
        </message>
        <message>
            <source>Cannot read classified kernel events; stopping without claiming a clean test.</source>
            <translation>Sınıflandırılmış çekirdek olayları okunamıyor; temiz test iddia edilmeden duruluyor.</translation>
        </message>
        <message>
            <source>Critical platform emergency event: %1</source>
            <translation>Kritik platform acil durum olayı: %1</translation>
        </message>
        <message>
            <source>Cannot durably save the recovery journal; no test was started.</source>
            <translation>Kurtarma günlüğü kalıcı olarak kaydedilemedi. Test başlatılmadı.</translation>
        </message>
        <message>
            <source>Scene or CPU curve changed while the benchmark was paused.</source>
            <translation>Ölçüm duraklatılmışken sahne veya CPU eğrisi değişti.</translation>
        </message>
        <message>
            <source>Resuming the benchmark.</source>
            <translation>Ölçüm devam ediyor.</translation>
        </message>
        <message>
            <source>The power profile is still not &quot;%1&quot;. The benchmark is still paused.</source>
            <translation>Güç profili hâlâ &quot;%1&quot; değil. Ölçüm duraklatılmış durumda.</translation>
        </message>
        <message>
            <source>Invalid CO search journal</source>
            <translation>Geçersiz CO arama günlüğü</translation>
        </message>
        <message>
            <source>The interrupted CO Search journal cannot be read (or is larger than 1 MiB).</source>
            <translation>Yarıda kalan CO Arama günlüğü okunamıyor (ya da 1 MiB'tan büyük).</translation>
        </message>
        <message>
            <source>Cannot remove the CO search journal</source>
            <translation>CO arama günlüğü kaldırılamıyor</translation>
        </message>
        <message>
            <source>Resetting the CPU curve to stock before discarding the interrupted search…</source>
            <translation>Yarıda kalan arama silinmeden önce CPU eğrisi fabrika ayarına sıfırlanıyor…</translation>
        </message>
        <message>
            <source>Recovery cancelled after stock reset; the journal is kept.</source>
            <translation>Stok değerine sıfırlamadan sonra kurtarma iptal edildi; günlük korundu.</translation>
        </message>
        <message>
            <source>Recovery cancelled; stock reset was not confirmed: %1. The journal is kept.</source>
            <translation>Kurtarma iptal edildi; stok değerine sıfırlama doğrulanamadı: %1. Günlük korundu.</translation>
        </message>
        <message>
            <source>Reset failed: %1. The journal is kept; use Ryzen Curve → Reset, or reboot.</source>
            <translation>Sıfırlama başarısız: %1. Günlük saklandı; Ryzen Curve → Sıfırla kullanın ya da yeniden başlatın.</translation>
        </message>
        <message>
            <source>CPU helper timed out; waiting for its actual exit before continuing.</source>
            <translation>CPU yardımcısı zaman aşımına uğradı; devam etmeden önce gerçekten sonlanması bekleniyor.</translation>
        </message>
        <message>
            <source>It cannot be safely resumed. Discard the old journal?</source>
            <translation>Güvenle devam ettirilemez. Eski günlük silinsin mi?</translation>
        </message>
        <message>
            <source>It cannot be safely resumed, and its interrupted value cannot be identified for a crash guard. Discard the old journal?</source>
            <translation>Güvenle devam ettirilemez ve yarıda kalan değer crash koruması için belirlenemiyor. Eski günlük silinsin mi?</translation>
        </message>
        <message>
            <source>The CPU curve is reset to stock first: the interrupted value may still be applied in this boot.</source>
            <translation>Önce CPU eğrisi fabrika ayarına sıfırlanır: yarıda kalan değer bu açılışta hâlâ uygulanmış olabilir.</translation>
        </message>
        <message>
            <source>The CPU curve is not changed: the machine has restarted since.</source>
            <translation>CPU eğrisi değiştirilmez: makine o zamandan beri yeniden başlatıldı.</translation>
        </message>
        <message>
            <source>Invalid CO search journal discarded.</source>
            <translation>Geçersiz CO arama günlüğü silindi.</translation>
        </message>
        <message>
            <source>The interrupted CO Search journal is incompatible or damaged.</source>
            <translation>Yarıda kalan CO Arama günlüğü uyumsuz veya bozuk.</translation>
        </message>
        <message>
            <source>Boot identity</source>
            <translation>Açılış kimliği</translation>
        </message>
        <message>
            <source>Cannot verify boot ID; recovery is blocked.</source>
            <translation>Açılış kimliği doğrulanamıyor; kurtarma engellendi.</translation>
        </message>
        <message>
            <source>The journal has no valid pending-state marker.</source>
            <translation>Günlükte geçerli bir bekleyen-deneme işareti yok.</translation>
        </message>
        <message>
            <source>Saved candidate and search state disagree (journal: %1).</source>
            <translation>Kayıtlı aday ile arama durumu uyuşmuyor (günlük: %1).</translation>
        </message>
        <message>
            <source>Recovery guard failed</source>
            <translation>Kurtarma koruması başarısız</translation>
        </message>
        <message>
            <source>Cannot save the interrupted CO candidate to the persistent crash guard. Neither resuming nor discarding the journal is safe until this is repaired.</source>
            <translation>Kesilen CO adayı kalıcı crash korumasına kaydedilemiyor. Bu onarılana kadar günlüğe devam etmek de onu atmak da güvenli değildir.</translation>
        </message>
        <message>
            <source>The CPU topology changed since this search started (BIOS, SMT or a parked CCD): its cores and logical CPUs no longer match this machine.</source>
            <translation>Bu arama başladığından beri CPU topolojisi değişti (BIOS, SMT ya da park edilmiş bir CCD): çekirdekleri ve mantıksal CPU'ları artık bu makineyle eşleşmiyor.</translation>
        </message>
        <message>
            <source>Recovery cancelled; the journal is kept.</source>
            <translation>Kurtarma iptal edildi; günlük korundu.</translation>
        </message>
        <message>
            <source>the last resolved trial</source>
            <translation>son çözümlenen deneme</translation>
        </message>
        <message>
            <source>The search stopped after its previous trial was already resolved. No candidate will be replayed.</source>
            <translation>Arama, önceki denemesi zaten çözümlendikten sonra durdu. Hiçbir aday yeniden oynatılmayacak.</translation>
        </message>
        <message>
            <source>%1 was interrupted. The CPU curve was reset to stock, and resuming will run this trial again.</source>
            <translation>%1 kesintiye uğradı. CPU eğrisi fabrika ayarına döndürüldü. Devam ettiğinizde bu deneme yeniden çalıştırılacak.</translation>
        </message>
        <message>
            <source>The search was interrupted during %1. Undervolted cores back off by 2 points before it runs again: only the core the system logs blame, if they blame one; otherwise every undervolted core.</source>
            <translation>Arama %1 sırasında yarıda kaldı. Tekrar çalışmadan önce undervolt’lu çekirdekler 2 puan geri alınır: sistem logları bir çekirdeği suçluyorsa yalnızca o, aksi halde tüm undervolt’lu çekirdekler.</translation>
        </message>
        <message>
            <source>The search was interrupted while trying %1. That value is recorded as a crash: this core keeps its last passing value, and it is never tested at that value or below again, in this or any later search.</source>
            <translation>Arama %1 denenirken yarıda kaldı. Bu değer crash olarak kaydedildi: bu çekirdek son geçen değerini korur ve ne bu aramada ne de sonraki aramalarda o değer veya altıyla bir daha test edilmez.</translation>
        </message>
        <message>
            <source>The application stopped during %1 while the machine kept running. It counts as a failed verification: every undervolted core backs off by 1 point before it runs again.</source>
            <translation>Uygulama %1 sırasında durdu, makine ise çalışmaya devam etti. Bu, başarısız bir doğrulama sayılır: yeniden çalışmadan önce undervolt uygulanan her çekirdek 1 puan geri çekilir.</translation>
        </message>
        <message>
            <source>The application stopped while trying %1, but the machine kept running. That value counts as failed in this search only, as a wrong result would; no crash guard is recorded.</source>
            <translation>Uygulama %1 denenirken durdu, ancak makine çalışmaya devam etti. Bu değer, hatalı bir sonuçta olduğu gibi yalnızca bu aramada başarısız sayılır; crash koruması kaydedilmez.</translation>
        </message>
        <message>
            <source>All-core: %1</source>
            <translation>Tüm çekirdekler: %1</translation>
        </message>
        <message>
            <source>Interrupted candidate (not the next candidate): %1</source>
            <translation>Kesintiye uğrayan aday (bir sonraki aday değil): %1</translation>
        </message>
        <message>
            <source>Next candidate preview: %1 (%2 s of tests, excluding overhead). %3</source>
            <translation>Sonraki aday önizlemesi: %1 (ek işlem süresi hariç %2 sn test). %3</translation>
        </message>
        <message>
            <source>No further candidate in the current search state.</source>
            <translation>Mevcut arama durumunda başka aday yok.</translation>
        </message>
        <message>
            <source>Next candidate unavailable: crash guard could not be read.</source>
            <translation>Sonraki aday kullanılamıyor: çökme koruması okunamadı.</translation>
        </message>
        <message>
            <source>System logs: %1</source>
            <translation>Sistem logları: %1</translation>
        </message>
        <message>
            <source>Search recovery paused</source>
            <translation>Arama kurtarma duraklatıldı</translation>
        </message>
        <message>
            <source>Two unexpected reboots interrupted this search.</source>
            <translation>İki beklenmeyen yeniden başlatma bu aramayı yarıda kesti.</translation>
        </message>
        <message>
            <source>
Discard this search and retain the crash exclusions? Cancel keeps the journal.</source>
            <translation>
Bu arama silinsin ve çökme dışlamaları korunsun mu? İptal, günlüğü saklar.</translation>
        </message>
        <message>
            <source>Resume CO search</source>
            <translation>CO aramasına devam et</translation>
        </message>
        <message>
            <source>Suspected reboots in this search so far: %1.</source>
            <translation>Bu aramada şimdiye kadarki şüpheli reboot sayısı: %1.</translation>
        </message>
        <message>
            <source>Resume after resetting the CPU curve to stock? No discards this interrupted search (its values so far stay in the table and can be saved).</source>
            <translation>CPU eğrisi stock’a sıfırlandıktan sonra devam edilsin mi? Hayır bu yarıda kalan aramayı siler (o ana kadarki değerler tabloda kalır ve kaydedilebilir).</translation>
        </message>
        <message>
            <source>Interrupted search discarded. Its values so far are in the table; Save result keeps them (not verified).</source>
            <translation>Yarıda kalan arama silindi. O ana kadarki değerleri tabloda; Sonucu kaydet ile saklanabilir (doğrulanmadı).</translation>
        </message>
        <message>
            <source>End game sessions first.</source>
            <translation>Önce oyun oturumlarını bitirin.</translation>
        </message>
        <message>
            <source>Recorded crash exclusions cannot be read. No CO value was written.</source>
            <translation>Kaydedilen çökme dışlamaları okunamıyor. Hiçbir CO değeri yazılmadı.</translation>
        </message>
        <message>
            <source>Recovery journal failed</source>
            <translation>Kurtarma günlüğü başarısız</translation>
        </message>
        <message>
            <source>Cannot durably commit the recovered state. No CO value was applied.</source>
            <translation>Kurtarılan durum kalıcı olarak kaydedilemiyor. Hiçbir CO değeri uygulanmadı.</translation>
        </message>
        <message>
            <source>Recovery: continuing after last resolved trial. Resetting to stock first.</source>
            <translation>Kurtarma: son çözümlenen denemeden sonra devam ediliyor. Önce stoka sıfırlanıyor.</translation>
        </message>
        <message>
            <source>Recovery: %1 runs again. Resetting to stock first.</source>
            <translation>Kurtarma: %1 yeniden çalıştırılacak. Önce fabrika ayarına sıfırlanıyor.</translation>
        </message>
        <message>
            <source>Recovery: %1 marked unsafe and excluded. Resetting to stock first.</source>
            <translation>Kurtarma: %1 güvensiz olarak işaretlendi ve dışlandı. Önce stoka sıfırlanıyor.</translation>
        </message>
        <message>
            <source>Recovery: %1 counted as failed in this search. Resetting to stock first.</source>
            <translation>Kurtarma: %1 bu aramada başarısız sayıldı. Önce fabrika ayarına sıfırlanıyor.</translation>
        </message>
        <message>
            <source>Reset failed: %1. Not resuming.</source>
            <translation>Sıfırlama başarısız: %1. Devam edilmiyor.</translation>
        </message>
        <message>
            <source>Reading the system logs of the crashed boot…</source>
            <translation>Çöken açılışın sistem logları okunuyor…</translation>
        </message>
        <message>
            <source>(Machine checks from this boot's start were not used: the boot history cannot confirm that the previous boot is the one that crashed.)</source>
            <translation>(Bu açılışın başındaki machine check kayıtları kullanılmadı: açılış geçmişi, önceki açılışın çöken açılış olduğunu doğrulayamıyor.)</translation>
        </message>
        <message>
            <source>CPU curve or game tuning ownership changed before launch. No trial was started.</source>
            <translation>Başlatmadan önce CPU eğrisi veya oyun ayarı sahipliği değişti. Hiçbir deneme başlatılmadı.</translation>
        </message>
        <message>
            <source>Wait for the CPU test to finish before starting CO Search.</source>
            <translation>CO Araması’nı başlatmadan önce CPU testinin bitmesini bekleyin.</translation>
        </message>
        <message>
            <source>Cannot verify boot ID.</source>
            <translation>Açılış kimliği doğrulanamıyor.</translation>
        </message>
        <message>
            <source>CO Search is measuring CPU stability</source>
            <translation>CO Araması CPU kararlılığını ölçüyor</translation>
        </message>
        <message>
            <source>The system sleep inhibitor could not be acquired. CO Search was not started.</source>
            <translation>Sistemin uykuya geçmesi engellenemedi. CO Araması başlatılmadı.</translation>
        </message>
        <message>
            <source>A conflicting operation is active. No CO Search trial was started.</source>
            <translation>Çakışan bir işlem sürüyor. CO Araması denemesi başlatılmadı.</translation>
        </message>
        <message>
            <source>Search cancelled before the first trial</source>
            <translation>Arama ilk denemeden önce iptal edildi</translation>
        </message>
        <message>
            <source>%1 search, %2 level, limit %3. Every tested candidate will be cleared afterward.</source>
            <translation>%1 araması, %2 seviyesi, sınır %3. Test edilen her aday sonrasında temizlenecek.</translation>
        </message>
        <message>
            <source>After a coarse failure, test untried offsets one point at a time inside the passing interval.</source>
            <translation>Kaba bir başarısızlıktan sonra, geçen aralıktaki denenmemiş değerleri birer puan dene.</translation>
        </message>
        <message>
            <source>Per-core: step %1. A core's first failure after a pass ends it at its last passing value; a failed Start climbs back by the step. You can change the step during the run.</source>
            <translation>Çekirdek başına: adım %1. Bir geçişten sonraki ilk hata çekirdeği son geçen değerinde bitirir; hata veren bir Start adım adım yukarı çıkar. Adımı arama sırasında değiştirebilirsiniz.</translation>
        </message>
        <message>
            <source>Cannot read classified kernel events; not starting.</source>
            <translation>Sınıflandırılmış çekirdek olayları okunamıyor; başlatılmıyor.</translation>
        </message>
        <message>
            <source>MCA threshold counters are not readable here: corrected errors count only once the kernel logs them (its MCE poll can take up to 5 minutes), so a pass is weaker evidence.</source>
            <translation>MCA eşik sayaçları burada okunamıyor: düzeltilen hatalar ancak çekirdek bunları günlüğe yazınca sayılır (MCE yoklaması 5 dakikaya kadar sürebilir), bu yüzden geçmek daha zayıf bir kanıttır.</translation>
        </message>
        <message>
            <source>Measuring per-core stock throughput before continuous verification…</source>
            <translation>Sürekli doğrulamadan önce çekirdek başına stok verim ölçülüyor…</translation>
        </message>
        <message>
            <source>Stock baseline incomplete</source>
            <translation>Stok temel ölçümü eksik</translation>
        </message>
        <message>
            <source>Scenes are not available here; choose "keep the current settings".</source>
            <translation>Sahneler burada kullanılamıyor; "mevcut ayarları koru" seçeneğini seçin.</translation>
        </message>
        <message>
            <source>Cancelled</source>
            <translation>İptal edildi</translation>
        </message>
        <message>
            <source>Search finished</source>
            <translation>Arama tamamlandı</translation>
        </message>
        <message>
            <source>Measuring single-core throughput with the found curve (clock-stretch check)…</source>
            <translation>Bulunan eğriyle tek çekirdek iş hacmi ölçülüyor (saat esnemesi kontrolü)…</translation>
        </message>
        <message>
            <source>Search interrupted by system suspend.</source>
            <translation>Sistem askıya alındığı için arama kesildi.</translation>
        </message>
        <message>
            <source>Wrong result during the throughput run with the found curve: it is NOT stable and is not saved as verified.</source>
            <translation>Bulunan eğriyle iş hacmi çalıştırması sırasında yanlış sonuç: kararlı DEĞİL ve doğrulanmış olarak kaydedilmedi.</translation>
        </message>
        <message>
            <source>Restart with continuous verification enabled to record stock throughput.</source>
            <translation>Varsayılan (stok) verimi kaydetmek için sürekli doğrulama etkinken yeniden başlatın.</translation>
        </message>
        <message>
            <source>Cannot durably save the recovery journal; no CO offset was written.</source>
            <translation>Kurtarma günlüğü kalıcı olarak kaydedilemiyor; hiçbir CO ofseti yazılmadı.</translation>
        </message>
        <message>
            <source>Trial %1: %2 (about %3 s plus setup). %4</source>
            <translation>Deneme %1: %2 (yaklaşık %3 sn + hazırlık). %4</translation>
        </message>
        <message>
            <source>SMU write rejected: %1</source>
            <translation>SMU yazması reddedildi: %1</translation>
        </message>
        <message>
            <source>Cancelled after in-flight write</source>
            <translation>Süren yazma sonrasında iptal edildi</translation>
        </message>
        <message>
            <source>The CPU curve journal does not match the benchmark candidate.</source>
            <translation>CPU eğrisi kaydı, ölçümde denenen değerlerle eşleşmiyor.</translation>
        </message>
        <message>
            <source>CPU test failed to start.</source>
            <translation>İşlemci testi başlatılamadı.</translation>
        </message>
        <message>
            <source>Trial %1: your own test, %2 min</source>
            <translation>Deneme %1: kendi testiniz, %2 dk</translation>
        </message>
        <message>
            <source>Your own test reported a wrong result.</source>
            <translation>Kendi testiniz yanlış sonuç bildirdi.</translation>
        </message>
        <message>
            <source>          first wrong result: %1</source>
            <translation>          ilk hatalı sonuç: %1</translation>
        </message>
        <message>
            <source>          wrong result on CPU %1</source>
            <translation>          CPU %1 üzerinde yanlış sonuç</translation>
        </message>
        <message>
            <source>Trial %1: %2 · test %3/%4 · cycle %5 · %6 · %7%8</source>
            <translation>Deneme %1: %2 · test %3/%4 · döngü %5 · %6 · %7%8</translation>
        </message>
        <message>
            <source>Cancelled while testing</source>
            <translation>Test sırasında iptal edildi</translation>
        </message>
        <message>
            <source>Your own test ended after %1 s with code %2 without testing: check the command.</source>
            <translation>Kendi testiniz %1 sn sonra %2 koduyla, test yapmadan bitti: komutu denetleyin.</translation>
        </message>
        <message>
            <source>CPU test crashed (exit status %1). Applying additional CO safety margin.</source>
            <translation>İşlemci testi çöktü (çıkış durumu %1). Ek CO güvenlik payı uygulanıyor.</translation>
        </message>
        <message>
            <source>CPU test did not complete (%1): %2</source>
            <translation>İşlemci testi tamamlanmadı (%1): %2</translation>
        </message>
        <message>
            <source>Interrupted between loads</source>
            <translation>Yükler arasında kesildi</translation>
        </message>
        <message>
            <source>Cancelled after CPU test</source>
            <translation>İşlemci testinden sonra iptal edildi</translation>
        </message>
        <message>
            <source>CPU throttling event observed (continuing; no CO temperature limit): %1</source>
            <translation>İşlemci kısma olayı görüldü (devam ediliyor; CO sıcaklık sınırı yok): %1</translation>
        </message>
        <message>
            <source>Hardware error in the %1, not in a CPU core: the curve cannot be judged. Test the memory at stock timings first.</source>
            <translation>Donanım hatası bir işlemci çekirdeğinde değil, şurada: %1. Eğri bu sonuçla değerlendirilemez. Önce belleği stok zamanlamalarla test edin.</translation>
        </message>
        <message>
            <source>Hardware fault reported during trial: %1</source>
            <translation>Deneme sırasında donanım hatası bildirildi: %1</translation>
        </message>
        <message>
            <source>Corrected machine-check errors counted during trial (%1: %2 → %3)</source>
            <translation>Deneme sırasında sayılan düzeltilmiş machine-check hataları (%1: %2 → %3)</translation>
        </message>
        <message>
            <source>Hardware error on CPU %1 outside the isolated core; cannot attribute failure safely.</source>
            <translation>Yalıtılmış çekirdek dışında, CPU %1 üzerinde donanım hatası; başarısızlık güvenle ilişkilendirilemiyor.</translation>
        </message>
        <message>
            <source>Cannot persist a crash guard after a stress worker crash; stopping.</source>
            <translation>Bir stres işçisi çöktükten sonra crash koruması kalıcı kaydedilemiyor; duruluyor.</translation>
        </message>
        <message>
            <source>Passed: %1</source>
            <translation>Geçti: %1</translation>
        </message>
        <message>
            <source>FAILED: %1%2</source>
            <translation>BAŞARISIZ: %1%2</translation>
        </message>
        <message>
            <source> (CPU %1)</source>
            <translation> (CPU %1)</translation>
        </message>
        <message>
            <source>Clean rounds: %1 · error-free for %2 s</source>
            <translation>Temiz turlar: %1 · %2 sn hatasız</translation>
        </message>
        <message>
            <source>Continuous verification starts with the next round.</source>
            <translation>Sürekli doğrulama bir sonraki turda başlar.</translation>
        </message>
        <message>
            <source>CCD%1 / %2 finished at %3: it is not tested more negative than that again.</source>
            <translation>CCD%1 / %2 %3 değerinde bitti: bundan daha negatif bir değerle tekrar test edilmez.</translation>
        </message>
        <message>
            <source>Recovery cancellation requested; waiting for the current helper to finish. The journal is protected.</source>
            <translation>Kurtarma iptali istendi; mevcut yardımcının sonlanması bekleniyor. Günlük korunuyor.</translation>
        </message>
        <message>
            <source>Waiting for in-flight write before resetting.</source>
            <translation>Sıfırlamadan önce süren yazma bekleniyor.</translation>
        </message>
        <message>
            <source>Cancelled by user / guard</source>
            <translation>Kullanıcı / koruma tarafından iptal edildi</translation>
        </message>
        <message>
            <source> — requesting stock reset.</source>
            <translation> — stok sıfırlama isteniyor.</translation>
        </message>
        <message>
            <source> — CPU curve ownership unavailable; no reset dispatched.</source>
            <translation> — CPU eğrisi işlem rezervasyonu alınamadı; sıfırlama başlatılmadı.</translation>
        </message>
        <message>
            <source>CO search %1</source>
            <translation>CO araması %1</translation>
        </message>
        <message>
            <source>CO search %1 (not verified)</source>
            <translation>CO search %1 (doğrulanmadı)</translation>
        </message>
        <message>
            <source>Save Result as Profile</source>
            <translation>Sonucu profil olarak kaydet</translation>
        </message>
        <message>
            <source>This search did not finish its verification: these values passed only the tests run so far.</source>
            <translation>Bu arama doğrulamasını bitirmedi: bu değerler yalnızca şimdiye kadar çalıştırılan testleri geçti.</translation>
        </message>
        <message>
            <source>Profile name:</source>
            <translation>Profil adı:</translation>
        </message>
        <message>
            <source> point(s) towards stock</source>
            <translation> puan stoka doğru</translation>
        </message>
        <message>
            <source>Saved value = found value + margin on every undervolted core (never past 0). Many users keep 1-2 points of margin for daily use.</source>
            <translation>Kaydedilen değer = bulunan değer + pay, undervolt yapılan her çekirdekte (asla 0'ı geçmez). Birçok kullanıcı günlük kullanım için 1-2 puan pay bırakır.</translation>
        </message>
        <message>
            <source>Margin:</source>
            <translation>Pay:</translation>
        </message>
        <message>
            <source>Invalid name</source>
            <translation>Geçersiz ad</translation>
        </message>
        <message>
            <source>Use a name without '/' or '\', not starting with '.', up to 100 characters.</source>
            <translation>'/' veya '\' içermeyen, '.' ile başlamayan, en fazla 100 karakterlik bir ad kullanın.</translation>
        </message>
        <message>
            <source>Overwrite profile</source>
            <translation>Profilin üzerine yaz</translation>
        </message>
        <message>
            <source>A profile named '%1' exists. Replace it?</source>
            <translation>'%1' adlı bir profil var. Değiştirilsin mi?</translation>
        </message>
        <message>
            <source>Save failed</source>
            <translation>Kaydetme başarısız</translation>
        </message>
        <message>
            <source>Could not write the profile.</source>
            <translation>Profil yazılamadı.</translation>
        </message>
        <message>
            <source>Result saved as Ryzen Curve profile '%1'.</source>
            <translation>Sonuç '%1' Ryzen Curve profili olarak kaydedildi.</translation>
        </message>
        <message>
            <source>Result saved as Ryzen Curve profile '%1' (NOT verified: the search did not finish).</source>
            <translation>Sonuç '%1' Ryzen Curve profili olarak kaydedildi (DOĞRULANMADI: arama bitmedi).</translation>
        </message>
        <message>
            <source> Margin: +%1 on every undervolted core.</source>
            <translation> Pay: undervolt yapılan her çekirdekte +%1.</translation>
        </message>
        <message>
            <source>Result copied into the Start column: %1</source>
            <translation>Sonuç Start sütununa kopyalandı: %1</translation>
        </message>
        <message>
            <source>Watcher: %1</source>
            <translation>Gözetleyici: %1</translation>
        </message>
        <message>
            <source>Could not save CO session history; existing archive was preserved.</source>
            <translation>CO oturum geçmişi kaydedilemedi; mevcut arşiv korundu.</translation>
        </message>
        <message>
            <source>Search load remaining: 0 s. Throughput comparison and scene restoration are separate.</source>
            <translation>Kalan arama yükü: 0 sn. İş hacmi karşılaştırması ve sahne geri yükleme ayrı işlemlerdir.</translation>
        </message>
        <message>
            <source>Remaining time unknown: stock reset was not confirmed.</source>
            <translation>Kalan süre bilinmiyor: stok değerlere sıfırlama doğrulanmadı.</translation>
        </message>
        <message>
            <source>CO Search: reset FAILED</source>
            <translation>CO Search: sıfırlama BAŞARISIZ</translation>
        </message>
        <message>
            <source>CO Search finished</source>
            <translation>CO Search bitti</translation>
        </message>
        <message>
            <source>CO Search stopped</source>
            <translation>CO Search durdu</translation>
        </message>
        <message>
            <source>The CPU curve could not be reset. Use Ryzen Curve → Reset, or reboot.</source>
            <translation>İşlemci eğrisi sıfırlanamadı. Ryzen Eğrisi → Sıfırla'yı kullanın veya yeniden başlatın.</translation>
        </message>
        <message>
            <source>Values: %1</source>
            <translation>Değerler: %1</translation>
        </message>
        <message>
            <source>Show</source>
            <translation>Göster</translation>
        </message>
        <message>
            <source>Reset failed</source>
            <translation>Sıfırlama başarısız</translation>
        </message>
        <message>
            <source>CPU curve reset could not be confirmed. Use Ryzen Curve → Reset, or reboot before continuing.</source>
            <translation>İşlemci eğrisi sıfırlaması doğrulanamadı. Devam etmeden önce Ryzen Eğrisi → Sıfırla'yı kullanın veya yeniden başlatın.</translation>
        </message>
        <message>
            <source>SMU reset confirmed. Result: %1. %2</source>
            <translation>SMU sıfırlaması doğrulandı. Sonuç: %1. %2</translation>
        </message>
        <message>
            <source>Saving the profile FAILED.</source>
            <translation>Profil kaydedilemedi.</translation>
        </message>
        <message>
            <source>Saved as Ryzen Curve profile '%1': load and apply it there. Many users keep 1-2 points of margin above a searched value for daily use; run long tests before relying on it.</source>
            <translation>'%1' adlı Ryzen Eğrisi profili olarak kaydedildi: orada yükleyip uygulayın. Birçok kullanıcı günlük kullanım için aranan değerin üstünde 1-2 puan pay bırakır; ona güvenmeden önce uzun testler çalıştırın.</translation>
        </message>
        <message>
            <source>SMU reset confirmed. The search did not finish; nothing was saved automatically. Save result keeps the values found so far, marked as not verified.</source>
            <translation>SMU sıfırlaması doğrulandı. Arama bitmedi; otomatik bir şey kaydedilmedi. Sonucu kaydet, o ana kadar bulunan değerleri "doğrulanmadı" olarak saklar.</translation>
        </message>
        <message>
            <source>No scene was active before the search: the CO search scene stays applied.</source>
            <translation>Aramadan önce etkin bir sahne yoktu: CO arama sahnesi uygulanmış kalır.</translation>
        </message>
        <message>
            <source>Previous scene restoration could not be started.</source>
            <translation>Önceki sahnenin geri yüklenmesi başlatılamadı.</translation>
        </message>
    </context>
    <context>
        <name>CpuInventoryView</name>
        <message>
            <source>Item</source>
            <translation>Öğe</translation>
        </message>
        <message>
            <source>Value</source>
            <translation>Değer</translation>
        </message>
        <message>
            <source>Details</source>
            <translation>Ayrıntılar</translation>
        </message>
        <message>
            <source>Copy raw JSON</source>
            <translation>Ham JSON verilerini kopyala</translation>
        </message>
        <message>
            <source>Reading hardware information…</source>
            <translation>Donanım bilgileri okunuyor…</translation>
        </message>
        <message>
            <source>Could not read hardware information: %1</source>
            <translation>Donanım bilgileri okunamadı: %1</translation>
        </message>
        <message>
            <source>Invalid helper reply</source>
            <translation>Geçersiz yardımcı program yanıtı</translation>
        </message>
        <message>
            <source>Read-only snapshot. Mapped features are not proof of write support; factory limits are not rollback values.</source>
            <translation>Salt okunur görünüm. Eşlenen özellikler yazma desteğini kanıtlamaz. Geri alma işleminde fabrika sınırları kullanılmaz.</translation>
        </message>
        <message>
            <source>Read-only ACPI inventory. Reported ranges are not recommended or verified stable settings.</source>
            <translation>Salt okunur ACPI envanteri. Bildirilen aralıklar öneri değildir ve kararlılıkları doğrulanmamıştır.</translation>
        </message>
        <message>
            <source>A successful read does not guarantee stability. Check the allowed range before testing.</source>
            <translation>Başarılı okuma kararlılığı garanti etmez. Denemeden önce izin verilen aralığı kontrol edin.</translation>
        </message>
        <message>
            <source>Not reported</source>
            <translation>Bildirilmedi</translation>
        </message>
        <message>
            <source>Yes</source>
            <translation>Evet</translation>
        </message>
        <message>
            <source>No</source>
            <translation>Hayır</translation>
        </message>
        <message>
            <source>See raw JSON</source>
            <translation>Ham JSON verilerine bakın</translation>
        </message>
        <message>
            <source>None reported</source>
            <translation>Yok</translation>
        </message>
        <message>
            <source>Curve Shaper</source>
            <translation>Curve Shaper</translation>
        </message>
        <message>
            <source>iGPU Curve Optimizer</source>
            <translation>iGPU Curve Optimizer</translation>
        </message>
        <message>
            <source>PBO · PPT</source>
            <translation>PBO · PPT</translation>
        </message>
        <message>
            <source>PBO · TDC</source>
            <translation>PBO · TDC</translation>
        </message>
        <message>
            <source>PBO · EDC</source>
            <translation>PBO · EDC</translation>
        </message>
        <message>
            <source>PBO · Temperature limit (Tctl)</source>
            <translation>PBO · Sıcaklık sınırı (Tctl)</translation>
        </message>
        <message>
            <source>PBO · Scalar</source>
            <translation>PBO · Çarpan</translation>
        </message>
        <message>
            <source>PBO · Maximum boost frequency (Fmax)</source>
            <translation>PBO · En yüksek hızlandırma frekansı (Fmax)</translation>
        </message>
        <message>
            <source>Mobile DPTC · STAPM</source>
            <translation>Mobil DPTC · STAPM</translation>
        </message>
        <message>
            <source>Mobile DPTC · Fast PPT</source>
            <translation>Mobil DPTC · Hızlı PPT</translation>
        </message>
        <message>
            <source>Mobile DPTC · Slow PPT</source>
            <translation>Mobil DPTC · Yavaş PPT</translation>
        </message>
        <message>
            <source>Read error</source>
            <translation>Okuma hatası</translation>
        </message>
        <message>
            <source>Measurements</source>
            <translation>Ölçümler</translation>
        </message>
        <message>
            <source>Limit: %1 · Usage: %2</source>
            <translation>Sınır: %1 · Kullanım: %2</translation>
        </message>
        <message>
            <source>Parameters</source>
            <translation>Parametreler</translation>
        </message>
        <message>
            <source>Range: %1 – %2</source>
            <translation>Aralık: %1 – %2</translation>
        </message>
        <message>
            <source>Step: %1</source>
            <translation>Adım: %1</translation>
        </message>
        <message>
            <source>Choices: %1</source>
            <translation>Seçenekler: %1</translation>
        </message>
        <message>
            <source>ID: %1</source>
            <translation>Kimlik: %1</translation>
        </message>
        <message>
            <source>%1 – %2</source>
            <translation>%1 – %2</translation>
        </message>
        <message>
            <source>CPU and firmware</source>
            <translation>İşlemci ve ürün yazılımı</translation>
        </message>
        <message>
            <source>BIOS version</source>
            <translation>BIOS sürümü</translation>
        </message>
        <message>
            <source>CPU family</source>
            <translation>İşlemci ailesi</translation>
        </message>
        <message>
            <source>Hardware profile</source>
            <translation>Donanım profili</translation>
        </message>
        <message>
            <source>CPUID family / model</source>
            <translation>CPUID ailesi / modeli</translation>
        </message>
        <message>
            <source>Curve Optimizer readback supported</source>
            <translation>Curve Optimizer geri okuma desteği</translation>
        </message>
        <message>
            <source>Live offsets read in this report</source>
            <translation>Bu raporda okunan canlı ofsetler</translation>
        </message>
        <message>
            <source>Physical slot mapping verified</source>
            <translation>Fiziksel yuva eşlemesi doğrulandı</translation>
        </message>
        <message>
            <source>Readback verification</source>
            <translation>Geri okuma doğrulaması</translation>
        </message>
        <message>
            <source>Readback note</source>
            <translation>Geri okuma notu</translation>
        </message>
        <message>
            <source>Boot safety hold</source>
            <translation>Açılış koruması</translation>
        </message>
        <message>
            <source>No hold reported</source>
            <translation>Engel bildirilmedi</translation>
        </message>
        <message>
            <source>Hardware feature support</source>
            <translation>Donanım özellik desteği</translation>
        </message>
        <message>
            <source>Supported hardware profile</source>
            <translation>Desteklenen donanım profili</translation>
        </message>
        <message>
            <source>Feature inventory</source>
            <translation>Özellik envanteri</translation>
        </message>
        <message>
            <source>Mapped</source>
            <translation>Eşlendi</translation>
        </message>
        <message>
            <source>Not mapped</source>
            <translation>Eşlenmedi</translation>
        </message>
        <message>
            <source>Probe allowed: %1 · Experimental mobile profile: %2 · Write candidate: %3</source>
            <translation>Sorgu izni: %1 · Deneysel mobil profil: %2 · Yazma adayı: %3</translation>
        </message>
        <message>
            <source>PBO factory limits</source>
            <translation>PBO fabrika sınırları</translation>
        </message>
        <message>
            <source>PPT (package power)</source>
            <translation>PPT (paket gücü)</translation>
        </message>
        <message>
            <source>TDC (sustained current)</source>
            <translation>TDC (sürekli akım)</translation>
        </message>
        <message>
            <source>EDC (peak current)</source>
            <translation>EDC (tepe akım)</translation>
        </message>
        <message>
            <source>Scalar</source>
            <translation>Çarpan</translation>
        </message>
        <message>
            <source>Maximum boost frequency (Fmax)</source>
            <translation>En yüksek hızlandırma frekansı (Fmax)</translation>
        </message>
        <message>
            <source>Fused APU slow PPT</source>
            <translation>APU fabrika yavaş PPT sınırı</translation>
        </message>
        <message>
            <source>Sustained power (TDP)</source>
            <translation>Sürekli güç (TDP)</translation>
        </message>
        <message>
            <source>Maximum junction temperature</source>
            <translation>En yüksek bağlantı sıcaklığı</translation>
        </message>
        <message>
            <source>Firmware reports overclockable</source>
            <translation>Ürün yazılımına göre hız aşırtma mümkün</translation>
        </message>
        <message>
            <source>EXPO active</source>
            <translation>EXPO etkin</translation>
        </message>
        <message>
            <source>LN2 mode</source>
            <translation>LN2 modu</translation>
        </message>
        <message>
            <source>Power, current and temperature telemetry</source>
            <translation>Güç, akım ve sıcaklık verileri</translation>
        </message>
        <message>
            <source>Mobile DPTC limits</source>
            <translation>Mobil DPTC sınırları</translation>
        </message>
        <message>
            <source>%1 headroom</source>
            <translation>%1 kullanılabilir pay</translation>
        </message>
        <message>
            <source>SMU driver and PM table</source>
            <translation>SMU sürücüsü ve PM tablosu</translation>
        </message>
        <message>
            <source>Atomic driver device present</source>
            <translation>Atomik sürücü aygıtı mevcut</translation>
        </message>
        <message>
            <source>Driver version</source>
            <translation>Sürücü sürümü</translation>
        </message>
        <message>
            <source>SMU version</source>
            <translation>SMU sürümü</translation>
        </message>
        <message>
            <source>Driver codename ID</source>
            <translation>Sürücü kod adı kimliği</translation>
        </message>
        <message>
            <source>PM table version</source>
            <translation>PM tablosu sürümü</translation>
        </message>
        <message>
            <source>Recognized PM table layout</source>
            <translation>Tanınan PM tablosu düzeni</translation>
        </message>
        <message>
            <source>Minimum PM table size</source>
            <translation>En küçük PM tablosu boyutu</translation>
        </message>
        <message>
            <source>bytes</source>
            <translation>bayt</translation>
        </message>
        <message>
            <source>Sample PM table version</source>
            <translation>Örnekteki PM tablosu sürümü</translation>
        </message>
        <message>
            <source>Sample PM table layout</source>
            <translation>Örnekteki PM tablosu düzeni</translation>
        </message>
        <message>
            <source>Actual PM table size</source>
            <translation>Gerçek PM tablosu boyutu</translation>
        </message>
        <message>
            <source>Trial policies</source>
            <translation>Deneme kuralları</translation>
        </message>
        <message>
            <source>Curve Shaper frequency bands</source>
            <translation>Curve Shaper frekans aralıkları</translation>
        </message>
        <message>
            <source>Curve Shaper temperature bands</source>
            <translation>Curve Shaper sıcaklık aralıkları</translation>
        </message>
        <message>
            <source>Curve Shaper read</source>
            <translation>Curve Shaper okuma</translation>
        </message>
        <message>
            <source>Advanced live read</source>
            <translation>Gelişmiş canlı okuma</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>Kullanılamıyor</translation>
        </message>
        <message>
            <source>Curve Shaper write</source>
            <translation>Curve Shaper yazma</translation>
        </message>
        <message>
            <source>iGPU Curve Optimizer write</source>
            <translation>iGPU Curve Optimizer yazma</translation>
        </message>
        <message>
            <source>Live PBO write</source>
            <translation>Canlı PBO yazma</translation>
        </message>
        <message>
            <source>Read only</source>
            <translation>Salt okunur</translation>
        </message>
        <message>
            <source>Qualified trial only</source>
            <translation>Yalnızca onaylı deneme</translation>
        </message>
        <message>
            <source>Qualified reduction trial only</source>
            <translation>Yalnızca onaylı azaltma denemesi</translation>
        </message>
        <message>
            <source>Experimental mobile trial with optional Keep</source>
            <translation>Deneysel mobil deneme, ayar korunabilir</translation>
        </message>
        <message>
            <source>PBO trial candidates</source>
            <translation>Denenebilen PBO ayarları</translation>
        </message>
        <message>
            <source>Mobile trial candidates</source>
            <translation>Denenebilen mobil ayarlar</translation>
        </message>
        <message>
            <source>ACPI AOD discovery</source>
            <translation>ACPI AOD keşfi</translation>
        </message>
        <message>
            <source>Firmware variable present</source>
            <translation>Ürün yazılımı değişkeni mevcut</translation>
        </message>
        <message>
            <source>Verified variable mapping</source>
            <translation>Doğrulanmış değişken eşlemesi</translation>
        </message>
        <message>
            <source>AML hints</source>
            <translation>AML ipuçları</translation>
        </message>
        <message>
            <source>AML hint</source>
            <translation>AML ipucu</translation>
        </message>
        <message>
            <source>Table: %1</source>
            <translation>Tablo: %1</translation>
        </message>
        <message>
            <source>Live settings</source>
            <translation>Canlı ayarlar</translation>
        </message>
        <message>
            <source>Feature</source>
            <translation>Özellik</translation>
        </message>
        <message>
            <source>Experimental mobile profile</source>
            <translation>Deneysel mobil profil</translation>
        </message>
        <message>
            <source>Write candidate</source>
            <translation>Yazma adayı</translation>
        </message>
        <message>
            <source>Read only. No verified write profile for this firmware and feature.</source>
            <translation>Salt okunur. Bu ürün yazılımı ve özellik için doğrulanmış yazma profili yok.</translation>
        </message>
        <message>
            <source>Curve Shaper offsets</source>
            <translation>Curve Shaper ofsetleri</translation>
        </message>
        <message>
            <source>Minimum</source>
            <translation>En düşük</translation>
        </message>
        <message>
            <source>Low</source>
            <translation>Düşük</translation>
        </message>
        <message>
            <source>Medium</source>
            <translation>Orta</translation>
        </message>
        <message>
            <source>High</source>
            <translation>Yüksek</translation>
        </message>
        <message>
            <source>Maximum</source>
            <translation>En yüksek</translation>
        </message>
        <message>
            <source>Offsets</source>
            <translation>Ofsetler</translation>
        </message>
        <message>
            <source>Cold: %1</source>
            <translation>Soğuk: %1</translation>
        </message>
        <message>
            <source>Moderate: %1 · Hot: %2</source>
            <translation>Ilık: %1 · Sıcak: %2</translation>
        </message>
        <message>
            <source>points</source>
            <translation>puan</translation>
        </message>
        <message>
            <source>Current value</source>
            <translation>Geçerli değer</translation>
        </message>
        <message>
            <source>Trial range</source>
            <translation>Deneme aralığı</translation>
        </message>
        <message>
            <source>ACPI AOD inventory</source>
            <translation>ACPI AOD envanteri</translation>
        </message>
        <message>
            <source>Read-only</source>
            <translation>Salt okunur</translation>
        </message>
        <message>
            <source>AOD version</source>
            <translation>AOD sürümü</translation>
        </message>
        <message>
            <source>Readable tables</source>
            <translation>Okunabilen tablolar</translation>
        </message>
        <message>
            <source>Skipped parameters</source>
            <translation>Atlanan parametreler</translation>
        </message>
        <message>
            <source>Parameter ranges and current values</source>
            <translation>Parametre aralıkları ve geçerli değerler</translation>
        </message>
    </context>
    <context>
        <name>CpuStressBox</name>
        <message>
            <source>CPU Test</source>
            <translation>CPU testi</translation>
        </message>
        <message>
            <source>Checks Curve Optimizer offsets. Install ryzen-cpustress to run the test.</source>
            <translation>Curve Optimizer ofsetlerini sınar. Testi çalıştırmak için ryzen-cpustress aracını kurun.</translation>
        </message>
        <message>
            <source>Runs work whose correct result is known and compares every result, and looks for machine checks and lockups in the kernel log. It does not change the CPU curve. Per core: one thread visits every core in turn at its highest boost, where a Curve Optimizer or undervolt offset fails first; use it after per-core offsets. All cores: every CPU at once; use it after an all-core offset. SSE keeps the clock highest; AVX2 / AVX-512 add heat and current. Hover the loads for what each one does. An unstable offset can also freeze or reset the machine: the core that was loaded is then shown here after the reboot. A pass is evidence, not proof. Each result is kept with the CPU curve in effect.</source>
            <translation>Doğru sonucu bilinen işler çalıştırır, her sonucu karşılaştırır ve çekirdek günlüğünde machine check hatalarını ve kilitlenmeleri arar. CPU eğrisini değiştirmez. Çekirdek başına: tek iş parçacığı her çekirdeği sırayla en yüksek boost hızında dolaşır; Curve Optimizer veya undervolt ofseti ilk orada başarısız olur. Çekirdek başına ofsetlerden sonra kullanın. Tüm çekirdekler: bütün CPU’lar aynı anda; tüm çekirdek ofsetinden sonra kullanın. SSE saat hızını en yüksekte tutar; AVX2 / AVX-512 ısı ve akım ekler. Her yükün ne yaptığını görmek için üzerine gelin. Kararsız bir ofset bilgisayarı dondurabilir veya yeniden başlatabilir: o sırada yük altındaki çekirdek yeniden açılıştan sonra burada gösterilir. Başarılı sonuç kanıt değil, belirtidir. Her sonuç, o an geçerli CPU eğrisiyle birlikte saklanır.</translation>
        </message>
        <message>
            <source>Looks for the core that fails at its offset. An unstable offset can freeze or reset the machine.</source>
            <translation>Ofsetinde hata veren çekirdeği arar. Kararsız bir ofset bilgisayarı dondurabilir veya yeniden başlatabilir.</translation>
        </message>
        <message>
            <source>The kernel log could not be read: machine checks and lockups are not counted, only wrong results.</source>
            <translation>Çekirdek günlüğü okunamadı: machine check hataları ve kilitlenmeler sayılmaz, yalnız yanlış sonuçlar sayılır.</translation>
        </message>
        <message>
            <source>Test</source>
            <translation>Test</translation>
        </message>
        <message>
            <source>Per core</source>
            <translation>Çekirdek başına</translation>
        </message>
        <message>
            <source>All cores</source>
            <translation>Tüm çekirdekler</translation>
        </message>
        <message>
            <source>Rounds</source>
            <translation>Tur</translation>
        </message>
        <message>
            <source>How many times every core is visited.</source>
            <translation>Her çekirdeğin kaç kez test edileceği.</translation>
        </message>
        <message>
            <source>Start</source>
            <translation>Başlat</translation>
        </message>
        <message>
            <source>Idle ↔ load transitions</source>
            <translation>Boşta ↔ yük geçişleri</translation>
        </message>
        <message>
            <source>The last third of each core's time (all cores: of the run) alternates short bursts with pauses of
1-200 ms, so the core keeps leaving idle states and boosting again. Curve Optimizer offsets often
fail there although a steady load passes.</source>
            <translation>Her çekirdeğin süresinin (tüm çekirdeklerde: testin) son üçte biri kısa yük patlamalarını 1-200 ms
duraklamalarla değiştirir; çekirdek sürekli boşta durumlarından çıkıp yeniden boost'a geçer. Curve Optimizer
ofsetleri sabit yükü geçse bile çoğu zaman burada çöker.</translation>
        </message>
        <message>
            <source>Reading CPU test capabilities…</source>
            <translation>CPU test yetenekleri okunuyor…</translation>
        </message>
        <message>
            <source>Date</source>
            <translation>Tarih</translation>
        </message>
        <message>
            <source>Duration</source>
            <translation>Süre</translation>
        </message>
        <message>
            <source>Errors</source>
            <translation>Hatalar</translation>
        </message>
        <message>
            <source>Result</source>
            <translation>Sonuç</translation>
        </message>
        <message>
            <source>Failed</source>
            <translation>Hatalı</translation>
        </message>
        <message>
            <source>CPU Curve</source>
            <translation>CPU eğrisi</translation>
        </message>
        <message>
            <source>while %1 was loaded</source>
            <translation>%1 yükteyken</translation>
        </message>
        <message>
            <source>during the core-switching test</source>
            <translation>çekirdekler arası geçiş testi sırasında</translation>
        </message>
        <message>
            <source>during the all-core test</source>
            <translation>tüm çekirdek testi sırasında</translation>
        </message>
        <message>
            <source>%1 at offset %2</source>
            <translation>%1, ofset %2</translation>
        </message>
        <message>
            <source>The machine went down %1 (CPU curve: %2). Back that offset off before trusting it.</source>
            <translation>Makine %1 kapandı (CPU eğrisi: %2). Güvenmeden önce o ofseti geri çekin.</translation>
        </message>
        <message>
            <source>CPU test: the machine went down</source>
            <translation>CPU testi: makine kapandı</translation>
        </message>
        <message>
            <source>ryzen-cpustress could not read the CPU topology.</source>
            <translation>ryzen-cpustress CPU topolojisini okuyamadı.</translation>
        </message>
        <message numerus="yes">
            <source>%n min</source>
            <translation>
                <numerusform>%n dk</numerusform>
            </translation>
        </message>
        <message>
            <source>SSE (highest boost)</source>
            <translation>SSE (en yüksek boost)</translation>
        </message>
        <message>
            <source>Power limit (AVX)</source>
            <translation>Güç sınırı (AVX)</translation>
        </message>
        <message>
            <source>CO cycle</source>
            <translation>CO döngüsü</translation>
        </message>
        <message>
            <source>Core switching</source>
            <translation>Çekirdekler arası geçiş</translation>
        </message>
        <message>
            <source>FFT in RAM</source>
            <translation>RAM'de FFT</translation>
        </message>
        <message>
            <source>ZenSMU: transient</source>
            <translation>ZenSMU: ani yük değişimi</translation>
        </message>
        <message>
            <source>ZenSMU: mixed</source>
            <translation>ZenSMU: karışık</translation>
        </message>
        <message>
            <source>ZenSMU: integer</source>
            <translation>ZenSMU: tamsayı</translation>
        </message>
        <message>
            <source>ZenSMU: floating point</source>
            <translation>ZenSMU: kayan nokta</translation>
        </message>
        <message>
            <source>ZenSMU: cache</source>
            <translation>ZenSMU: önbellek</translation>
        </message>
        <message>
            <source>ZenSMU: memory</source>
            <translation>ZenSMU: bellek</translation>
        </message>
        <message>
            <source>The lightest load: the core stays at its highest boost clock, where an offset usually fails first.</source>
            <translation>En hafif yük: çekirdek en yüksek boost saatinde kalır; bir offset genellikle önce orada hata verir.</translation>
        </message>
        <message>
            <source>256-bit vector work: more current and heat, a lower clock.</source>
            <translation>256 bit vektör işlemleri: daha çok akım ve ısı, daha düşük saat.</translation>
        </message>
        <message>
            <source>512-bit vector work: still more current and heat.</source>
            <translation>512 bit vektör işlemleri: akım ve ısı daha da yüksek.</translation>
        </message>
        <message>
            <source>The load that draws the most current. With all cores it runs into the package power limit.</source>
            <translation>En çok akım çeken yük. Tüm çekirdeklerde paket güç sınırına dayanır.</translation>
        </message>
        <message>
            <source>The cycle of CO Search, one minute each: big-number FFTs with SSE and AVX and an integer transform, then ten idle / load patterns.</source>
            <translation>CO Search'ün birer dakikalık döngüsü: SSE ve AVX ile büyük sayı FFT'leri ve bir tamsayı dönüşümü, ardından on boşta / yük deseni.</translation>
        </message>
        <message>
            <source>One thread jumps from core to core every 0.3-60 ms, over every pair of cores: each core wakes straight into its boost.</source>
            <translation>Tek iş parçacığı 0,3-60 ms arayla çekirdekten çekirdeğe, bütün çekirdek çiftleri üzerinden atlar: her çekirdek uykudan doğrudan boost saatine çıkar.</translation>
        </message>
        <message>
            <source>An FFT larger than the L3 cache: the memory controller and RAM work together with the core.</source>
            <translation>L3 önbelleğinden büyük bir FFT: çekirdekle birlikte bellek denetleyicisi ve RAM de çalışır.</translation>
        </message>
        <message>
            <source>A small FFT and dense AVX2 work with a pause of 0.25 ms in between: the current steps up from idle about a thousand times a second.</source>
            <translation>Küçük bir FFT ve yoğun AVX2 işlemleri, arada 0,25 ms duraklama: akım saniyede yaklaşık bin kez boştan yüke sıçrar.</translation>
        </message>
        <message>
            <source>Integer, floating-point and cache work in quick turns.</source>
            <translation>Tamsayı, kayan nokta ve önbellek işleri hızla sırayla çalışır.</translation>
        </message>
        <message>
            <source>Integer unit only: 64-bit multiplies and bit mixing, forwards and back again.</source>
            <translation>Yalnızca tamsayı birimi: 64 bit çarpma ve bit karıştırma, ileri ve sonra geri.</translation>
        </message>
        <message>
            <source>A chain of multiply-add steps on 8 numbers. Lighter than AVX2.</source>
            <translation>8 sayı üzerinde çarpma-toplama zinciri. AVX2'den hafiftir.</translation>
        </message>
        <message>
            <source>Writes, changes and reads back 256 KiB in the L1 and L2 caches, each time in another order.</source>
            <translation>L1 ve L2 önbelleğinde 256 KiB'ı yazar, değiştirir ve geri okur; her seferinde başka bir sırayla.</translation>
        </message>
        <message>
            <source>Bit patterns in a buffer larger than the L3 cache. A wrong result can come from the RAM as well as from the core.</source>
            <translation>L3 önbelleğinden büyük bir alanda bit desenleri. Yanlış sonuç çekirdekten olduğu gibi RAM'den de gelebilir.</translation>
        </message>
        <message>
            <source>CPU %1 (CCD%2 slot %3)</source>
            <translation>CPU %1 (CCD%2, yuva %3)</translation>
        </message>
        <message>
            <source>CPU %1</source>
            <translation>CPU %1</translation>
        </message>
        <message>
            <source>Finish the curve write or trial before starting a test.</source>
            <translation>Teste başlamadan önce eğri yazma işlemini veya denemeyi bitirin.</translation>
        </message>
        <message>
            <source>The test settings are not valid.</source>
            <translation>Test ayarları geçerli değil.</translation>
        </message>
        <message>
            <source>Stop</source>
            <translation>Durdur</translation>
        </message>
        <message>
            <source>Core-switching test: %1 of %2 min</source>
            <translation>Çekirdekler arası geçiş testi: %1 / %2 dk</translation>
        </message>
        <message>
            <source>Per-core test: %1 of about %2 min, %3 of %4 cores done</source>
            <translation>Çekirdek başına test: yaklaşık %2 dk'nın %1. dk'sı, %4 çekirdekten %3 tanesi bitti</translation>
        </message>
        <message>
            <source>All-core test: %1 of %2 min</source>
            <translation>Tüm çekirdek testi: %2 dk'nın %1. dk'sı</translation>
        </message>
        <message>
            <source>now on %1</source>
            <translation>şimdi %1</translation>
        </message>
        <message numerus="yes">
            <source>%n error(s)</source>
            <translation>
                <numerusform>%n hata</numerusform>
            </translation>
        </message>
        <message>
            <source>No errors. A pass is evidence, not proof: the offset may still fail under another load or at idle.</source>
            <translation>Hata yok. Geçmek kanıttır, kesinlik değil: ofset başka bir yükte ya da boştayken yine çökebilir.</translation>
        </message>
        <message>
            <source>%1 wrong result(s), %2 machine check(s) / lockup(s). The CPU curve in effect is not stable.</source>
            <translation>%1 yanlış sonuç, %2 makine denetimi / kilitlenme. Etkin CPU eğrisi kararlı değil.</translation>
        </message>
        <message>
            <source>Wrong results on: %1.</source>
            <translation>Yanlış sonuç verenler: %1.</translation>
        </message>
        <message>
            <source>Kernel errors named: %1.</source>
            <translation>Kernel hatalarının adlandırdıkları: %1.</translation>
        </message>
        <message>
            <source>This load also uses the RAM: test the memory too before you blame the core.</source>
            <translation>Bu yük RAM’i de kullanır: çekirdeği suçlamadan önce belleği de test edin.</translation>
        </message>
        <message>
            <source>Make the offset of those slots less negative (for example by 5) in Ryzen Curve and test again.</source>
            <translation>Ryzen Curve'de bu slotların ofsetini daha az negatif yapın (örneğin 5) ve yeniden test edin.</translation>
        </message>
        <message>
            <source>Not finished: the test was stopped or ended early (exit code %1).</source>
            <translation>Bitmedi: test durduruldu ya da erken bitti (çıkış kodu %1).</translation>
        </message>
        <message>
            <source>The result could not be saved to %1.</source>
            <translation>Sonuç %1 dosyasına kaydedilemedi.</translation>
        </message>
        <message>
            <source>CPU test failed</source>
            <translation>CPU testi başarısız</translation>
        </message>
        <message numerus="yes">
            <source>%n error(s) during the CPU test.</source>
            <translation>
                <numerusform>CPU testi sırasında %n hata.</numerusform>
            </translation>
        </message>
        <message>
            <source>pass</source>
            <translation>geçti</translation>
        </message>
        <message>
            <source>fail</source>
            <translation>başarısız</translation>
        </message>
        <message>
            <source>machine went down</source>
            <translation>makine kapandı</translation>
        </message>
        <message>
            <source>running</source>
            <translation>sürüyor</translation>
        </message>
        <message>
            <source>incomplete</source>
            <translation>tamamlanmadı</translation>
        </message>
        <message>
            <source>transitions</source>
            <translation>geçişler</translation>
        </message>
        <message numerus="yes">
            <source>%n kernel</source>
            <translation>
                <numerusform>%n kernel</numerusform>
            </translation>
        </message>
        <message>
            <source>Last core under load: %1 at offset %2</source>
            <translation>Yük altındaki son çekirdek: %1, ofset %2</translation>
        </message>
        <message>
            <source>short scan</source>
            <translation>kısa tarama</translation>
        </message>
    </context>
    <context>
        <name>MainWindow</name>
        <message>
            <source>Language</source>
            <translation>Dil</translation>
        </message>
        <message>
            <source>Theme</source>
            <translation>Tema</translation>
        </message>
        <message>
            <source>Ryzen Curve</source>
            <translation>Ryzen Eğrisi</translation>
        </message>
        <message>
            <source>CPU Test</source>
            <translation>CPU testi</translation>
        </message>
        <message>
            <source>Curve trial</source>
            <translation>Eğri denemesi</translation>
        </message>
        <message>
            <source>Exit deferred</source>
            <translation>Çıkış ertelendi</translation>
        </message>
        <message>
            <source>Finish the active operations before exiting Ryzen Curve Optimizer.</source>
            <translation>Ryzen Curve Optimizer’dan çıkmadan önce etkin işlemleri tamamlayın.</translation>
        </message>
        <message>
            <source>Interface language. Applied by restarting the app.</source>
            <translation>Arayüz dili. Uygulama yeniden başlatılınca geçerli olur.</translation>
        </message>
        <message>
            <source>Auto</source>
            <translation>Otomatik</translation>
        </message>
        <message>
            <source>Could not save the language choice.</source>
            <translation>Dil seçimi kaydedilemedi.</translation>
        </message>
        <message>
            <source>Restart now to apply the language?</source>
            <translation>Dili uygulamak için şimdi yeniden başlatılsın mı?</translation>
        </message>
        <message>
            <source>Colour theme.</source>
            <translation>Renk teması.</translation>
        </message>
        <message>
            <source>Could not save the theme choice.</source>
            <translation>Tema seçimi kaydedilemedi.</translation>
        </message>
        <message>
            <source>Set or change unlock PIN…</source>
            <translation>Kilit PIN'ini belirle veya değiştir…</translation>
        </message>
        <message>
            <source>Unlocked</source>
            <translation>Kilit açık</translation>
        </message>
        <message>
            <source>Locked</source>
            <translation>Kilitli</translation>
        </message>
        <message>
            <source>New values can be written. Click to lock. The window locks when closed or after 10 minutes without input.</source>
            <translation>Yeni değerler yazılabilir. Kilitlemek için tıklayın. Pencere kapatıldığında veya 10 dakika etkileşim olmadığında kilitlenir.</translation>
        </message>
        <message>
            <source>Writing new values (curves and power limits) needs the PIN. Click to unlock.</source>
            <translation>Yeni değer yazmak (eğriler ve güç sınırları) PIN gerektirir. Kilidi açmak için tıklayın.</translation>
        </message>
        <message>
            <source>Set or change the PIN: the arrow next to this button.</source>
            <translation>PIN'i belirlemek veya değiştirmek için: bu düğmenin yanındaki ok.</translation>
        </message>
    </context>
    <context>
        <name>QObject</name>
        <message>
            <source>limit %1 °C</source>
            <translation>sınır %1 °C</translation>
        </message>
        <message>
            <source>peak %1 °C</source>
            <translation>en yüksek %1 °C</translation>
        </message>
        <message>
            <source>Temperature over the last 10 minutes</source>
            <translation>Son 10 dakikanın sıcaklığı</translation>
        </message>
        <message>
            <source>Confirm aggressive Curve Optimizer offsets</source>
            <translation>Agresif Curve Optimizer ofsetlerini onayla</translation>
        </message>
        <message>
            <source>This operation allows an offset of %1. Offsets below %2 can cause computation errors, freezes or reboots. Apply these offsets?</source>
            <translation>Bu işlem %1 ofsetine izin verir. %2 altındaki ofsetler hesaplama hatalarına, donmalara veya yeniden başlatmalara neden olabilir. Bu ofsetler uygulansın mı?</translation>
        </message>
    </context>
    <context>
        <name>RyzenAdvanced</name>
        <message>
            <source>Minimum</source>
            <translation>En düşük</translation>
        </message>
        <message>
            <source>Low</source>
            <translation>Düşük</translation>
        </message>
        <message>
            <source>Medium</source>
            <translation>Orta</translation>
        </message>
        <message>
            <source>High</source>
            <translation>Yüksek</translation>
        </message>
        <message>
            <source>Maximum</source>
            <translation>En yüksek</translation>
        </message>
        <message>
            <source>Cold</source>
            <translation>Soğuk</translation>
        </message>
        <message>
            <source>Moderate</source>
            <translation>Ilık</translation>
        </message>
        <message>
            <source>Hot</source>
            <translation>Sıcak</translation>
        </message>
        <message>
            <source>Include Curve Shaper</source>
            <translation>Curve Shaper’ı profile ekle</translation>
        </message>
        <message>
            <source>Live</source>
            <translation>Canlı</translation>
        </message>
        <message>
            <source>Target</source>
            <translation>Hedef</translation>
        </message>
        <message>
            <source>Include in profile</source>
            <translation>Profile ekle</translation>
        </message>
        <message>
            <source>Trial range</source>
            <translation>Deneme aralığı</translation>
        </message>
        <message>
            <source>Ryzen Curve Optimizer's window for one trial, set around the live value. It is not a firmware limit and not a verified stable range.</source>
            <translation>Uygulamanın tek bir deneme için canlı değerin çevresinde belirlediği pencere. Ürün yazılımı sınırı değildir, doğrulanmış kararlı bir aralık da değildir.</translation>
        </message>
        <message>
            <source>Mark: live value. Bar: target within the trial range.</source>
            <translation>Çizgi: canlı değer. Çubuk: deneme aralığındaki hedef.</translation>
        </message>
        <message>
            <source>Power, current and temperature</source>
            <translation>Güç, akım ve sıcaklık</translation>
        </message>
        <message>
            <source>Power and temperature</source>
            <translation>Güç ve sıcaklık</translation>
        </message>
        <message>
            <source>Boost and iGPU</source>
            <translation>Boost ve iGPU</translation>
        </message>
        <message>
            <source>Current, boost and iGPU</source>
            <translation>Akım, boost ve iGPU</translation>
        </message>
        <message>
            <source>Fast PPT (W)</source>
            <translation>Hızlı PPT (W)</translation>
        </message>
        <message>
            <source>PPT (W)</source>
            <translation>PPT (W)</translation>
        </message>
        <message>
            <source>STAPM (W)</source>
            <translation>STAPM (W)</translation>
        </message>
        <message>
            <source>Slow PPT (W)</source>
            <translation>Yavaş PPT (W)</translation>
        </message>
        <message>
            <source>TDC (A)</source>
            <translation>TDC (A)</translation>
        </message>
        <message>
            <source>EDC (A)</source>
            <translation>EDC (A)</translation>
        </message>
        <message>
            <source>Tctl (°C)</source>
            <translation>Tctl (°C)</translation>
        </message>
        <message>
            <source>Fmax (MHz)</source>
            <translation>Fmax (MHz)</translation>
        </message>
        <message>
            <source>Scalar (×)</source>
            <translation>Scalar (×)</translation>
        </message>
        <message>
            <source>iGPU offset</source>
            <translation>iGPU ofseti</translation>
        </message>
        <message>
            <source>Curve Shaper</source>
            <translation>Curve Shaper</translation>
        </message>
        <message>
            <source>Read ACPI AOD ranges</source>
            <translation>ACPI AOD aralıklarını oku</translation>
        </message>
        <message>
            <source>ACPI AOD ranges</source>
            <translation>ACPI AOD aralıkları</translation>
        </message>
        <message>
            <source>Hide ACPI AOD ranges</source>
            <translation>ACPI AOD aralıklarını gizle</translation>
        </message>
        <message>
            <source>CPU capabilities and factory limits</source>
            <translation>İşlemci özellikleri ve fabrika sınırları</translation>
        </message>
        <message>
            <source>Curve Shaper / PBO</source>
            <translation>Curve Shaper / PBO</translation>
        </message>
        <message>
            <source>Save CPU offsets too</source>
            <translation>CPU ofsetlerini de kaydet</translation>
        </message>
        <message>
            <source>Clear selection</source>
            <translation>Seçimi temizle</translation>
        </message>
        <message>
            <source>Read live</source>
            <translation>Canlı değerleri oku</translation>
        </message>
        <message>
            <source>Test selected for 30 s</source>
            <translation>Seçilenleri 30 sn dene</translation>
        </message>
        <message>
            <source>Approve for profiles in this mode</source>
            <translation>Bu modda profiller için onayla</translation>
        </message>
        <message>
            <source>Keep live setting</source>
            <translation>Ayarı koru</translation>
        </message>
        <message>
            <source>Revert now</source>
            <translation>Şimdi geri al</translation>
        </message>
        <message>
            <source>Power mode changed. Automatic rollback in %1 s.</source>
            <translation>Güç modu değişti. Ayarlar %1 sn sonra otomatik olarak geri alınacak.</translation>
        </message>
        <message>
            <source>Verified. Automatic rollback in %1 s.</source>
            <translation>Doğrulandı. %1 sn sonra otomatik olarak geri alınacak.</translation>
        </message>
        <message>
            <source>Firmware</source>
            <translation>Donanım yazılımı</translation>
        </message>
        <message>
            <source>Unavailable</source>
            <translation>Kullanılamıyor</translation>
        </message>
        <message>
            <source>Read only</source>
            <translation>Salt okunur</translation>
        </message>
        <message>
            <source>Uncheck to reset</source>
            <translation>Sıfırlamak için işareti kaldırın</translation>
        </message>
        <message>
            <source>Up to ±5 per cell</source>
            <translation>Hücre başına en fazla ±5</translation>
        </message>
        <message>
            <source>%1 to %2</source>
            <translation>%1 – %2</translation>
        </message>
        <message>
            <source>Read only. The active power mode could not be verified.</source>
            <translation>Salt okunur. Etkin güç modu doğrulanamadı.</translation>
        </message>
        <message>
            <source>All selected targets are managed by firmware in Custom.</source>
            <translation>Seçilen hedeflerin tümünü Özel (Custom) modda sistem yazılımı yönetir.</translation>
        </message>
        <message>
            <source>Check a setting or edit a target to include it in the profile.</source>
            <translation>Profile eklemek için bir ayarı işaretleyin veya hedefini değiştirin.</translation>
        </message>
        <message>
            <source>Read or review these targets before testing: %1</source>
            <translation>Denemeden önce şu hedefleri okuyun veya kontrol edin: %1</translation>
        </message>
        <message>
            <source>%1 · Selected settings: %2</source>
            <translation>%1 · Seçilen ayarlar: %2</translation>
        </message>
        <message>
            <source>Custom allows CPU CO, Curve Shaper, iGPU CO, TDC, EDC, Fmax and Scalar where supported. The firmware manages the power and temperature limits: Tctl, PPT, STAPM and fast/slow PPT stay saved but are skipped. Test and approve advanced targets separately in each mode.</source>
            <translation>Custom modunda, desteklendiği yerde CPU CO, Curve Shaper, iGPU CO, TDC, EDC, Fmax ve Scalar kullanılabilir. Güç ve sıcaklık sınırlarını ürün yazılımı yönetir: Tctl, PPT, STAPM ve hızlı/yavaş PPT kayıtlı kalır ama atlanır. Gelişmiş hedefleri her modda ayrı ayrı test edip onaylayın.</translation>
        </message>
        <message>
            <source>Finish the active CO operation first.</source>
            <translation>Önce devam eden CO işlemini tamamlayın.</translation>
        </message>
        <message>
            <source>Reading live values…</source>
            <translation>Canlı değerler okunuyor…</translation>
        </message>
        <message>
            <source>Read failed or power mode changed. Refresh live values.</source>
            <translation>Okuma başarısız oldu veya güç modu değişti. Canlı değerleri yenileyin.</translation>
        </message>
        <message>
            <source>Curve Shaper is not available on this computer now: %1</source>
            <translation>Curve Shaper şu anda bu bilgisayarda kullanılamıyor: %1</translation>
        </message>
        <message>
            <source>Unlock hardware controls first.</source>
            <translation>Önce donanım denetimlerinin kilidini açın.</translation>
        </message>
        <message>
            <source>Temporary hardware change</source>
            <translation>Geçici donanım değişikliği</translation>
        </message>
        <message>
            <source>Test these targets in %1? An unstable setting can freeze the computer before rollback.</source>
            <translation>Hedefler %1 modunda denensin mi? Kararsız bir ayar, geri alma işlemi başlamadan bilgisayarı dondurabilir.</translation>
        </message>
        <message>
            <source>Starting temporary trial…</source>
            <translation>Geçici deneme başlatılıyor…</translation>
        </message>
        <message>
            <source>Verified. Automatic rollback is armed.</source>
            <translation>Doğrulandı. Otomatik geri alma etkin.</translation>
        </message>
        <message>
            <source>Power mode changed. Automatic rollback is armed.</source>
            <translation>Güç modu değişti. Otomatik geri alma etkin.</translation>
        </message>
        <message>
            <source>Trial unverified. Read live again.</source>
            <translation>Deneme doğrulanamadı. Canlı değerleri yeniden okuyun.</translation>
        </message>
        <message>
            <source>Keep experimental setting</source>
            <translation>Deneysel ayarı koru</translation>
        </message>
        <message>
            <source>Stop rollback and allow profiles to reuse these exact settings in %1?</source>
            <translation>Geri alma durdurulsun ve profillerin bu ayarları %1 modunda aynen yeniden kullanmasına izin verilsin mi?</translation>
        </message>
        <message>
            <source>Stop automatic rollback and keep these settings for this session?</source>
            <translation>Otomatik geri alma durdurulsun ve ayarlar bu oturum için korunsun mu?</translation>
        </message>
        <message>
            <source>Verifying targets…</source>
            <translation>Hedefler doğrulanıyor…</translation>
        </message>
        <message>
            <source>Restoring original values…</source>
            <translation>Önceki değerler geri yükleniyor…</translation>
        </message>
        <message>
            <source>This trial had already ended. Check the live values.</source>
            <translation>Bu deneme zaten sona ermişti. Canlı değerleri kontrol edin.</translation>
        </message>
        <message>
            <source>Unverified. %1</source>
            <translation>Doğrulanamadı. %1</translation>
        </message>
        <message>
            <source>Original values restored and verified.</source>
            <translation>Önceki değerler geri yüklendi ve doğrulandı.</translation>
        </message>
        <message>
            <source>Kept for this session, but the approval for profiles failed: %1</source>
            <translation>Bu oturum için korundu, ancak profiller için onay başarısız oldu: %1</translation>
        </message>
        <message>
            <source>Approved for this mode. Save the profile to use it again.</source>
            <translation>Bu mod için onaylandı. Yeniden kullanmak için profili kaydedin.</translation>
        </message>
        <message>
            <source>Kept for this session.</source>
            <translation>Bu oturum için korundu.</translation>
        </message>
        <message>
            <source>Could not keep settings. %1</source>
            <translation>Ayarlar korunamadı. %1</translation>
        </message>
    </context>
    <context>
        <name>RyzenTab</name>
        <message>
            <source>Curve Optimizer</source>
            <translation>Curve Optimizer</translation>
        </message>
        <message>
            <source>SMU Telemetry</source>
            <translation>SMU Telemetrisi</translation>
        </message>
        <message>
            <source>Raw PM Table</source>
            <translation>Ham PM tablosu</translation>
        </message>
        <message>
            <source>Notice</source>
            <translation>Bildirim</translation>
        </message>
        <message>
            <source>Detected a partially populated CCD (%1). SMU slot IDs can differ from OS core IDs. Live CO fills only the slots confirmed by the SMU. A slot with Disable checked is not sent; its offset returns to 0.</source>
            <translation>Kısmen dolu CCD algılandı (%1). SMU yuva kimlikleri işletim sistemindeki çekirdek kimliklerinden farklı olabilir. Canlı CO, SMU’nun doğruladığı yuvaları doldurur. Devre dışı işaretli yuva gönderilmez; ofseti 0'a döner.</translation>
        </message>
        <message>
            <source>The fields may differ from the active curve. Click 'Refresh live CO' to read it.</source>
            <translation>Alanlar etkin eğriden farklı olabilir. Okumak için 'Canlı CO’yu yenile' düğmesine tıklayın.</translation>
        </message>
        <message>
            <source>Profile</source>
            <translation>Profil</translation>
        </message>
        <message>
            <source>✓ Saved profile</source>
            <translation>✓ Kayıtlı profil</translation>
        </message>
        <message>
            <source>Load</source>
            <translation>Yükle</translation>
        </message>
        <message>
            <source>Save</source>
            <translation>Kaydet</translation>
        </message>
        <message>
            <source>Delete</source>
            <translation>Sil</translation>
        </message>
        <message>
            <source>Apply profile</source>
            <translation>Profili uygula</translation>
        </message>
        <message>
            <source>Apply the saved profile. New or changed offsets need a one-time approval while unlocked.
This applies directly: Trial apply is not used.</source>
            <translation>Kayıtlı profili uygular. Yeni ya da değişmiş ofsetler kilit açıkken bir kerelik onay ister.
Doğrudan uygulanır: deneme uygulaması kullanılmaz.</translation>
        </message>
        <message>
            <source>Compare…</source>
            <translation>Karşılaştır…</translation>
        </message>
        <message>
            <source>Compared by recorded CCD / CCX / slot, not by array order. All-core and per-core values are separate. Matching slot numbers do not establish matching physical CPUs or stability.</source>
            <translation>Dizi sırasına değil, kayıtlı CCD / CCX / yuva bilgisine göre karşılaştırılır. Tüm çekirdek ve çekirdek başına değerler ayrıdır. Eşleşen yuva numaraları aynı fiziksel CPU'yu veya kararlılığı kanıtlamaz.</translation>
        </message>
        <message>
            <source>Refresh live CO</source>
            <translation>Canlı CO’yu yenile</translation>
        </message>
        <message>
            <source>Read the active offsets from the processor.</source>
            <translation>Etkin ofsetleri işlemciden oku.</translation>
        </message>
        <message>
            <source>Global</source>
            <translation>Genel</translation>
        </message>
        <message>
            <source>Reset Curve Optimizer</source>
            <translation>Curve Optimizer'ı sıfırla</translation>
        </message>
        <message>
            <source>Send --set-coall=0: clears the all-core offset AND every per-core offset.</source>
            <translation>--set-coall=0 gönderir: tüm çekirdek ofsetini VE çekirdek başına bütün ofsetleri temizler.</translation>
        </message>
        <message>
            <source>Clear every Curve Optimizer offset (all-core and per-core) back to 0?</source>
            <translation>Bütün Curve Optimizer ofsetleri (tüm çekirdek ve çekirdek başına) 0'a döndürülsün mü?</translation>
        </message>
        <message>
            <source>All-Core Offset</source>
            <translation>Tüm Çekirdekler</translation>
        </message>
        <message>
            <source>Offset:</source>
            <translation>Ofset:</translation>
        </message>
        <message>
            <source>Same offset on every core. Negative = undervolt.</source>
            <translation>Her çekirdeğe aynı ofset. Negatif = undervolt.</translation>
        </message>
        <message>
            <source>CO Search…</source>
            <translation>CO Araması…</translation>
        </message>
        <message>
            <source>CO Search (experimental): all-core or per-core offset search with 60-second CPU cycles; the curve is reset to stock afterwards and the result saved as a profile.</source>
            <translation>CO Search (deneysel): 60 saniyelik işlemci döngüleriyle tüm çekirdek veya çekirdek bazlı ofset araması; eğri sonrasında stoka sıfırlanır ve sonuç bir profil olarak kaydedilir.</translation>
        </message>
        <message>
            <source>Busy</source>
            <translation>Meşgul</translation>
        </message>
        <message>
            <source>Finish the current CPU curve write or trial first.</source>
            <translation>Önce mevcut işlemci eğrisi yazmasını veya denemesini bitirin.</translation>
        </message>
        <message>
            <source>Preview</source>
            <translation>Önizleme</translation>
        </message>
        <message>
            <source>Check the all-core setting without sending an SMU command.</source>
            <translation>SMU komutu göndermeden tüm çekirdeklere uygulanacak ayarı denetleyin.</translation>
        </message>
        <message>
            <source>Apply All-Core</source>
            <translation>Tüm çekirdeklere uygula</translation>
        </message>
        <message>
            <source>Per-Core Offsets</source>
            <translation>Çekirdek Başına</translation>
        </message>
        <message>
            <source>Fixed SMU slot layout: a slot number is the hardware's own, not the OS core number.</source>
            <translation>Sabit SMU yuva düzeni: yuva numarası donanımın kendi numarasıdır, işletim sisteminin çekirdek numarası değildir.</translation>
        </message>
        <message>
            <source>CCD0 only (%1 slots)</source>
            <translation>Yalnızca CCD0 (%1 yuva)</translation>
        </message>
        <message>
            <source>All CCDs (%1 slots)</source>
            <translation>Tüm CCD’ler (%1 yuva)</translation>
        </message>
        <message>
            <source>Slots on the other CCDs are not sent; their offsets return to 0.</source>
            <translation>Diğer CCD'lerdeki yuvalar gönderilmez; ofsetleri 0'a döner.</translation>
        </message>
        <message>
            <source>Live telemetry</source>
            <translation>Canlı telemetri</translation>
        </message>
        <message>
            <source>Boost</source>
            <translation>Frekans yükseltme</translation>
        </message>
        <message>
            <source>Peak clock</source>
            <translation>En yüksek frekans</translation>
        </message>
        <message>
            <source>Highest effective clock across the displayed cores.</source>
            <translation>Gösterilen çekirdeklerde ölçülen en yüksek etkin frekans.</translation>
        </message>
        <message>
            <source>Package power</source>
            <translation>Paket gücü</translation>
        </message>
        <message>
            <source>Requires VID + power.</source>
            <translation>VID + güç seçeneği gerekir.</translation>
        </message>
        <message>
            <source>VID + power</source>
            <translation>VID + güç</translation>
        </message>
        <message>
            <source>Per-core VID (MSR 0xC0010293) and RAPL core/package energy (MSR 0xC001029A/B), the same
registers CoreFreq reads, through the stock msr driver: one root helper per session
(ryzen-curve-optimizer-helper monitor_stream), only while this tab is visible. No CoreFreq module.</source>
            <translation>Çekirdek başına VID (MSR 0xC0010293) ve RAPL çekirdek/paket enerjisi (MSR 0xC001029A/B); CoreFreq'in
okuduğu yazmaçların aynısı, standart msr sürücüsüyle: oturum başına bir root yardımcısı
(ryzen-curve-optimizer-helper monitor_stream), yalnızca bu sekme görünürken. CoreFreq modülü gerekmez.</translation>
        </message>
        <message>
            <source>Record telemetry…</source>
            <translation>Telemetriyi kaydet…</translation>
        </message>
        <message>
            <source>Record VID, power and SMU limits from the visible monitor.</source>
            <translation>Görüntülenen izleyicideki VID, güç ve SMU sınırlarını kaydedin.</translation>
        </message>
        <message>
            <source>Thermal limit</source>
            <translation>Sıcaklık limiti</translation>
        </message>
        <message>
            <source>Clear</source>
            <translation>Temizle</translation>
        </message>
        <message>
            <source>Empty every per-core field and untick Disable (nothing is sent)</source>
            <translation>Çekirdek başına bütün alanları boşaltır ve Devre dışı işaretlerini kaldırır (hiçbir şey gönderilmez)</translation>
        </message>
        <message>
            <source>Apply Per-Core</source>
            <translation>Çekirdek başına uygula</translation>
        </message>
        <message>
            <source>Check the per-core settings without sending an SMU command.</source>
            <translation>SMU komutu göndermeden çekirdek başına ayarları denetleyin.</translation>
        </message>
        <message>
            <source>CCD %1 / SMU slot %2</source>
            <translation>CCD %1 / SMU yuvası %2</translation>
        </message>
        <message>
            <source>Output / Log</source>
            <translation>Çıktı / Günlük</translation>
        </message>
        <message>
            <source>ACTIVITY LOG  ·  Diagnostics</source>
            <translation>ETKİNLİK GÜNLÜĞÜ  ·  Tanılama</translation>
        </message>
        <message>
            <source>%1 CCD(s), %2 fixed SMU slots each (%3 total).</source>
            <translation>%1 CCD, her birinde %2 sabit SMU yuvası (toplam %3).</translation>
        </message>
        <message>
            <source>CCD topology could not be read from sysfs — assuming %1 CCDs. Verify before applying.</source>
            <translation>CCD topolojisi sysfs'ten okunamadı — %1 CCD varsayılıyor. Uygulamadan önce doğrulayın.</translation>
        </message>
        <message>
            <source>Partially-populated CCD detected — see the notice above about SMU slot IDs vs. OS core IDs.</source>
            <translation>Kısmen dolu CCD algılandı — SMU yuva kimlikleri ile işletim sistemi çekirdek kimlikleri hakkındaki yukarıdaki nota bakın.</translation>
        </message>
        <message>
            <source>%1 = CPUs (first thread per core): %2</source>
            <translation>%1 = CPU'lar (çekirdek başına ilk iş parçacığı): %2</translation>
        </message>
        <message>
            <source>CPPC highest_perf read per core from sysfs — shown in the 'cppc' column.</source>
            <translation>CPPC highest_perf her çekirdek için sysfs'ten okundu — 'cppc' sütununda gösteriliyor.</translation>
        </message>
        <message>
            <source>CPPC highest_perf not available from sysfs on this system — cppc column shows '–'.</source>
            <translation>Bu sistemde CPPC highest_perf sysfs'ten alınamıyor — cppc sütunu '–' gösterir.</translation>
        </message>
        <message>
            <source>Profile directory is not writable: %1</source>
            <translation>Profil dizini yazılabilir değil: %1</translation>
        </message>
        <message>
            <source>Fill every enabled slot of CCD%1 with this offset</source>
            <translation>CCD%1 üzerindeki tüm etkin yuvalara bu ofseti yaz</translation>
        </message>
        <message>
            <source>Fill</source>
            <translation>Doldur</translation>
        </message>
        <message>
            <source>k10temp / zenpower Tccd%1 (CCD die temperature)</source>
            <translation>k10temp / zenpower Tccd%1 (CCD yonga sıcaklığı)</translation>
        </message>
        <message>
            <source>Sum of the available core power readings for this CCD.</source>
            <translation>Bu CCD için okunabilen çekirdek güçlerinin toplamı.</translation>
        </message>
        <message>
            <source>Slot</source>
            <translation>Yuva</translation>
        </message>
        <message>
            <source>Offset</source>
            <translation>Ofset</translation>
        </message>
        <message>
            <source>Disable</source>
            <translation>Devre dışı</translation>
        </message>
        <message>
            <source>Firmware preferred-core rank of each core (CPPC highest_perf).
On X3D chips the 3D V-Cache mode (Optimizations) changes these ranks; the column always shows
the frequency-mode ranking (recorded in frequency mode, reused in cache mode).</source>
            <translation>Donanım yazılımının tercih ettiği çekirdek sıralaması (CPPC highest_perf).
X3D yongalarında 3D V-Cache modu (Optimizasyonlar) bu sıralamayı değiştirir. Sütunda her zaman frekans modunda kaydedilen sıralama gösterilir. Önbellek modunda da aynı sıralama kullanılır.</translation>
        </message>
        <message>
            <source>Effective clock (APERF/MPERF, /proc/cpuinfo), highest thread of the core.</source>
            <translation>Etkin saat hızı (APERF/MPERF, /proc/cpuinfo), çekirdeğin en yüksek iş parçacığı.</translation>
        </message>
        <message>
            <source>Requested core voltage from the VID (needs 'VID + power').</source>
            <translation>VID'den istenen çekirdek gerilimi ('VID + güç' gerekir).</translation>
        </message>
        <message>
            <source>RAPL core energy per second (needs 'VID + power').</source>
            <translation>Saniye başına RAPL çekirdek enerjisi ('VID + güç' gerekir).</translation>
        </message>
        <message>
            <source>Fixed SMU slot %1 of CCD%2 (hardware addressing, not the OS core id)
</source>
            <translation>CCD%2 üzerindeki sabit SMU yuvası %1 (donanım adresi. İşletim sistemindeki çekirdek kimliği farklı olabilir.)
</translation>
        </message>
        <message>
            <source>Curve Optimizer offset for this slot (%1..%2)</source>
            <translation>Bu yuva için Curve Optimizer ofseti (%1..%2)</translation>
        </message>
        <message>
            <source>Empty: not sent; its offset returns to 0.</source>
            <translation>Boş: gönderilmez; ofseti 0'a döner.</translation>
        </message>
        <message>
            <source>Disable this SMU slot.
Tick it if your CPU has no physical core here (e.g. a 6-core CCD uses only 6 of the 8 SMU slots). Not sent; its offset returns to 0.</source>
            <translation>Bu SMU yuvasını devre dışı bırakır.
İşlemcinizin burada fiziksel çekirdeği yoksa işaretleyin (örn. 6 çekirdekli CCD, 8 SMU yuvasının yalnızca 6'sını kullanır). Gönderilmez; ofseti 0'a döner.</translation>
        </message>
        <message>
            <source>Core mode: All CCDs (%1 slots)</source>
            <translation>Çekirdek kipi: Bütün CCD'ler (%1 yuva)</translation>
        </message>
        <message>
            <source>Core mode: CCD0 Only (%1 slots)</source>
            <translation>Çekirdek kipi: Yalnızca CCD0 (%1 yuva)</translation>
        </message>
        <message>
            <source>Per-core fields cleared.</source>
            <translation>Çekirdek başına alanlar temizlendi.</translation>
        </message>
        <message>
            <source>Missing Value</source>
            <translation>Eksik değer</translation>
        </message>
        <message>
            <source>Enter an offset to fill CCD%1 with.</source>
            <translation>CCD%1'i doldurmak için bir ofset girin.</translation>
        </message>
        <message>
            <source>Out of Range</source>
            <translation>Aralık dışında</translation>
        </message>
        <message>
            <source>Offset must be within %1..%2.</source>
            <translation>Ofset %1..%2 aralığında olmalı.</translation>
        </message>
        <message>
            <source>CCD%1: filled %2 slot(s) with offset %3. Click 'Apply Per-Core' to send it.</source>
            <translation>CCD%1: %2 yuva %3 ofsetiyle dolduruldu. Göndermek için 'Apply Per-Core'a tıklayın.</translation>
        </message>
        <message>
            <source>CCD%1: every slot is disabled, nothing filled.</source>
            <translation>CCD%1: bütün yuvalar devre dışı, hiçbir şey doldurulmadı.</translation>
        </message>
        <message>
            <source>Per-core offsets are not supported on this processor; the table is for monitoring only.</source>
            <translation>Bu işlemcide çekirdek başına ofset desteklenmiyor; tablo yalnızca izleme içindir.</translation>
        </message>
        <message>
            <source>Bring the parked CCD online first.</source>
            <translation>Önce park edilmiş CCD'yi çevrimiçi yapın.</translation>
        </message>
        <message>
            <source>Applying sets the other CCDs to 0.</source>
            <translation>Uygulanınca diğer CCD'ler 0 olur.</translation>
        </message>
        <message>
            <source>Please enter an all-core offset value.</source>
            <translation>Lütfen bir tüm çekirdek ofset değeri girin.</translation>
        </message>
        <message>
            <source>Trial curve kept.</source>
            <translation>Deneme eğrisi korundu.</translation>
        </message>
        <message>
            <source>Previous CO curve restored and verified.</source>
            <translation>Önceki CO eğrisi geri yüklendi ve doğrulandı.</translation>
        </message>
        <message>
            <source>Trial outcome unavailable. See the curve log.</source>
            <translation>Denemenin sonucu alınamadı. Eğri günlüğüne bakın.</translation>
        </message>
        <message>
            <source>Trial operation failed: %1</source>
            <translation>Deneme işlemi başarısız oldu: %1</translation>
        </message>
        <message>
            <source>%1: not a number ('%2')</source>
            <translation>%1: sayı değil ('%2')</translation>
        </message>
        <message>
            <source>%1: %2 is outside %3..%4</source>
            <translation>%1: %2, %3..%4 aralığının dışında</translation>
        </message>
        <message>
            <source>Invalid Values</source>
            <translation>Geçersiz değerler</translation>
        </message>
        <message>
            <source>Nothing was applied. Fix these first:

%1</source>
            <translation>Hiçbir şey uygulanmadı. Önce bunları düzeltin:

%1</translation>
        </message>
        <message>
            <source>No Input</source>
            <translation>Girdi yok</translation>
        </message>
        <message>
            <source>No per-core values have been entered.</source>
            <translation>Çekirdek başına değer girilmedi.</translation>
        </message>
        <message>
            <source>Skipping %1 slot(s) on the parked CCD (kept in the profile).</source>
            <translation>Park edilmiş CCD'deki %1 yuva atlanıyor (profilde tutuluyor).</translation>
        </message>
        <message>
            <source>%1 disabled slot(s) not sent; their offsets return to 0.</source>
            <translation>Devre dışı %1 yuva gönderilmedi; ofsetleri 0'a döner.</translation>
        </message>
        <message>
            <source>Previous operation still running, please wait.</source>
            <translation>Önceki işlem hâlâ sürüyor, lütfen bekleyin.</translation>
        </message>
        <message>
            <source>Keep or revert the active trial before applying another curve.</source>
            <translation>Başka bir eğri uygulamadan önce etkin denemedeki ayarları koruyun veya geri alın.</translation>
        </message>
        <message>
            <source>Sending '%1' via pkexec... (you may be prompted for a password)</source>
            <translation>'%1' pkexec ile gönderiliyor... (parola sorulabilir)</translation>
        </message>
        <message>
            <source>Preview failed. %1</source>
            <translation>Önizleme başarısız oldu. %1</translation>
        </message>
        <message>
            <source>The helper did not return a preview.</source>
            <translation>Yardımcı program önizleme döndürmedi.</translation>
        </message>
        <message>
            <source>All-core offset %1</source>
            <translation>Tüm çekirdeklerin ofseti: %1</translation>
        </message>
        <message>
            <source>Reset all offsets to 0 before applying the per-core values.</source>
            <translation>Çekirdek başına değerleri uygulamadan önce tüm ofsetleri 0’a sıfırlayın.</translation>
        </message>
        <message>
            <source>CCD%1/S%2: offset %3</source>
            <translation>CCD%1/S%2: ofset %3</translation>
        </message>
        <message>
            <source>Offsets below %1 require explicit confirmation.</source>
            <translation>%1 altındaki ofsetler açık onay gerektirir.</translation>
        </message>
        <message>
            <source>Preview for %1. No SMU commands sent.</source>
            <translation>%1 için önizleme. SMU’ya komut gönderilmedi.</translation>
        </message>
        <message>
            <source>Curve Optimizer preview</source>
            <translation>Curve Optimizer önizlemesi</translation>
        </message>
        <message>
            <source>Post-write readback (before any rollback):</source>
            <translation>Yazma sonrası geri okuma (herhangi bir geri almadan önce):</translation>
        </message>
        <message>
            <source>Requested all-core offset: %1</source>
            <translation>İstenen tüm çekirdek ofseti: %1</translation>
        </message>
        <message>
            <source>CCD%1/S%2: requested %3</source>
            <translation>CCD%1/S%2: istenen %3</translation>
        </message>
        <message>
            <source>Operation failed: %1</source>
            <translation>İşlem başarısız oldu: %1</translation>
        </message>
        <message>
            <source>see per-core results below</source>
            <translation>aşağıdaki çekirdek başına sonuçlara bakın</translation>
        </message>
        <message>
            <source>The helper did not return a trial ID and deadline.</source>
            <translation>Yardımcı program deneme kimliğini ve bitiş zamanını bildirmedi.</translation>
        </message>
        <message>
            <source>Command CCD%1/S%2 -&gt; offset %3 (%4)</source>
            <translation>Komut CCD%1/S%2 -&gt; ofset %3 (%4)</translation>
        </message>
        <message>
            <source>All cores</source>
            <translation>Tüm çekirdekler</translation>
        </message>
        <message>
            <source>CCD%1/S%2</source>
            <translation>CCD%1/S%2</translation>
        </message>
        <message>
            <source>Rollback · %1 · %2</source>
            <translation>Geri alma · %1 · %2</translation>
        </message>
        <message>
            <source>Restored CO values did not match: %1</source>
            <translation>Geri yüklenen CO değerleri eşleşmedi: %1</translation>
        </message>
        <message>
            <source>The previous CO curve was not fully restored: %1</source>
            <translation>Önceki CO eğrisi tam olarak geri yüklenmedi: %1</translation>
        </message>
        <message>
            <source>Rollback readback unavailable: %1</source>
            <translation>Geri alınan değerler okunamıyor: %1</translation>
        </message>
        <message>
            <source>The current Curve Optimizer state is unknown.</source>
            <translation>Curve Optimizer’ın geçerli durumu bilinmiyor.</translation>
        </message>
        <message>
            <source>✓ verified</source>
            <translation>✓ doğrulandı</translation>
        </message>
        <message>
            <source>⚠ RAM or core</source>
            <translation>⚠ RAM veya çekirdek</translation>
        </message>
        <message>
            <source>✗ crashed</source>
            <translation>✗ çöktü</translation>
        </message>
        <message>
            <source>✗ failed</source>
            <translation>✗ başarısız</translation>
        </message>
        <message>
            <source>per-core</source>
            <translation>çekirdek başına</translation>
        </message>
        <message>
            <source>all-core</source>
            <translation>tüm çekirdekler</translation>
        </message>
        <message>
            <source>CPU Test, %1 %2, %3: %4</source>
            <translation>CPU Testi, %1 %2, %3: %4</translation>
        </message>
        <message>
            <source>passed</source>
            <translation>geçti</translation>
        </message>
        <message>
            <source>the machine went down</source>
            <translation>makine çöktü</translation>
        </message>
        <message>
            <source>failed</source>
            <translation>başarısız</translation>
        </message>
        <message>
            <source>This load also uses the RAM: run the memory test before you blame the core.</source>
            <translation>Bu yük RAM'i de kullanır: çekirdeği suçlamadan önce bellek testini çalıştırın.</translation>
        </message>
        <message>
            <source>Save Error</source>
            <translation>Kaydetme hatası</translation>
        </message>
        <message>
            <source>Profile directory is not writable:
%1</source>
            <translation>Profil dizini yazılabilir değil:
%1</translation>
        </message>
        <message>
            <source>All-core</source>
            <translation>Tüm çekirdekler</translation>
        </message>
        <message>
            <source>Nothing was saved. Fix these first:

%1</source>
            <translation>Hiçbir şey kaydedilmedi. Önce bunları düzeltin:

%1</translation>
        </message>
        <message>
            <source>Save Profile</source>
            <translation>Profili kaydet</translation>
        </message>
        <message>
            <source>The all-core offset (%1) differs from the per-core offsets. A profile applies only one of them. Which one should it save?</source>
            <translation>Tüm çekirdek ofseti (%1) çekirdek başına ofsetlerden farklı. Profil bunlardan yalnızca birini uygular. Hangisi kaydedilsin?</translation>
        </message>
        <message>
            <source>Per-core</source>
            <translation>Çekirdek başına</translation>
        </message>
        <message>
            <source>Profile name:</source>
            <translation>Profil adı:</translation>
        </message>
        <message>
            <source>Invalid Name</source>
            <translation>Geçersiz ad</translation>
        </message>
        <message>
            <source>Use 1-64 characters: letters, digits, space, underscore or hyphen, starting with a letter or digit.</source>
            <translation>1-64 karakter kullanın: harf, rakam, boşluk, alt çizgi ya da kısa çizgi; ilk karakter harf ya da rakam olmalı.</translation>
        </message>
        <message>
            <source>Overwrite Profile</source>
            <translation>Profilin üzerine yaz</translation>
        </message>
        <message>
            <source>Profile '%1' already exists. Overwrite?</source>
            <translation>'%1' profili zaten var. Üzerine yazılsın mı?</translation>
        </message>
        <message>
            <source>Profile saved: %1</source>
            <translation>Profil kaydedildi: %1</translation>
        </message>
        <message>
            <source>No Profile</source>
            <translation>Profil yok</translation>
        </message>
        <message>
            <source>No profile selected to load.</source>
            <translation>Yüklenecek profil seçilmedi.</translation>
        </message>
        <message>
            <source>Load Error</source>
            <translation>Yükleme hatası</translation>
        </message>
        <message>
            <source>The profile file is larger than 256 KiB.</source>
            <translation>Profil dosyası 256 KiB'den büyük.</translation>
        </message>
        <message>
            <source>Profile file is not a JSON object.</source>
            <translation>Profil dosyası bir JSON nesnesi değil.</translation>
        </message>
        <message>
            <source>Invalid advanced settings.</source>
            <translation>Gelişmiş ayarlar geçersiz.</translation>
        </message>
        <message>
            <source>Profile loaded: %1</source>
            <translation>Profil yüklendi: %1</translation>
        </message>
        <message>
            <source>%1 slot(s) in the profile do not exist on this topology (%2 CCD(s)) and were ignored.</source>
            <translation>Profildeki %1 yuva bu topolojide (%2 CCD) yok ve yok sayıldı.</translation>
        </message>
        <message>
            <source>Delete Profile</source>
            <translation>Profili sil</translation>
        </message>
        <message>
            <source>Delete profile '%1'?</source>
            <translation>'%1' profili silinsin mi?</translation>
        </message>
        <message>
            <source>Delete Error</source>
            <translation>Silme hatası</translation>
        </message>
        <message>
            <source>Could not delete the profile.</source>
            <translation>Profil silinemedi.</translation>
        </message>
        <message>
            <source>Profile deleted: %1</source>
            <translation>Profil silindi: %1</translation>
        </message>
        <message>
            <source>Profile '%1' no longer exists.</source>
            <translation>'%1' profili artık yok.</translation>
        </message>
        <message>
            <source>Profile '%1' contains no offsets to apply.</source>
            <translation>'%1' profilinde uygulanacak ofset yok.</translation>
        </message>
        <message>
            <source> — advanced settings skipped because the power mode is unknown or did not switch</source>
            <translation> — güç modu belirlenemediği veya istenen moda geçilemediği için gelişmiş ayarlar atlandı</translation>
        </message>
        <message>
            <source> — Custom leaves power and temperature limits to the firmware</source>
            <translation> — Custom, güç ve sıcaklık sınırlarını ürün yazılımına bırakır</translation>
        </message>
        <message>
            <source> — advanced settings verified</source>
            <translation> — gelişmiş ayarlar doğrulandı</translation>
        </message>
        <message>
            <source>CPU offsets applied. </source>
            <translation>CPU ofsetleri uygulandı. </translation>
        </message>
        <message>
            <source>The active offsets may have changed. Your edits are kept; click to read the active offsets.</source>
            <translation>Etkin ofsetler değişmiş olabilir. Düzenlemeleriniz korundu; etkin ofsetleri okumak için tıklayın.</translation>
        </message>
        <message>
            <source>Live CO readback unavailable: %1</source>
            <translation>Canlı CO okunamadı (%1).</translation>
        </message>
        <message>
            <source>Load a supported ryzen_smu driver to read active offsets.</source>
            <translation>Etkin ofsetleri okumak için desteklenen bir ryzen_smu sürücüsü yükleyin.</translation>
        </message>
        <message>
            <source>Reading active offsets…</source>
            <translation>Etkin ofsetler okunuyor…</translation>
        </message>
        <message>
            <source>The helper did not return live offsets.</source>
            <translation>Yardımcı program canlı ofsetleri döndürmedi.</translation>
        </message>
        <message>
            <source>The fields were edited during the read. Refresh to load the active offsets.</source>
            <translation>Okuma sırasında kutular düzenlendi. Etkin ofsetleri yüklemek için yenileyin.</translation>
        </message>
        <message>
            <source>The helper returned an invalid SMU slot or offset.</source>
            <translation>Yardımcı program geçersiz bir SMU yuvası veya ofseti döndürdü.</translation>
        </message>
        <message>
            <source>The helper did not return any SMU slots.</source>
            <translation>Yardımcı program herhangi bir SMU yuvası döndürmedi.</translation>
        </message>
        <message>
            <source>The helper returned inconsistent all-core and per-core offsets.</source>
            <translation>Yardımcı program birbiriyle tutarsız tüm çekirdek ve çekirdek başına ofsetler döndürdü.</translation>
        </message>
        <message>
            <source>Mixed</source>
            <translation>Karışık</translation>
        </message>
        <message>
            <source>Active offsets read from the processor. Click to refresh.</source>
            <translation>Etkin ofsetler işlemciden okundu. Yenilemek için tıklayın.</translation>
        </message>
        <message>
            <source>Active Curve Optimizer offsets read from the processor.</source>
            <translation>Etkin Curve Optimizer ofsetleri işlemciden okundu.</translation>
        </message>
        <message>
            <source>CCD%1 is parked (offline) by Optimizations. Its offsets are kept in the profile. Per-core offsets cannot be applied until it is back online.</source>
            <translation>CCD%1 Optimizasyonlar tarafından park edildi (çevrimdışı). Ofsetleri profilde saklanır. Yeniden çevrimiçi olana kadar çekirdek başına ofsetler uygulanamaz.</translation>
        </message>
        <message>
            <source>parked</source>
            <translation>park edildi</translation>
        </message>
        <message>
            <source>%1: a core is missing or offline, so SMU slots cannot be matched to CPUs. CPPC, MHz, V and W are not shown for its slots.</source>
            <translation>%1: bir çekirdek eksik veya çevrimdışı olduğundan SMU yuvaları CPU'larla eşleştirilemiyor. Yuvalarında CPPC, MHz, V ve W gösterilmiyor.</translation>
        </message>
        <message>
            <source>Firmware preferred-core rank (CPPC highest_perf)</source>
            <translation>Firmware'in tercihli çekirdek sırası (CPPC highest_perf)</translation>
        </message>
        <message>
            <source>(not available)</source>
            <translation>(kullanılamıyor)</translation>
        </message>
        <message>
            <source>
Shown as in frequency mode (%1). Live value in cache mode: %2.</source>
            <translation>
Frekans kipindeki haliyle gösteriliyor (%1). Önbellek kipindeki canlı değer: %2.</translation>
        </message>
        <message>
            <source>recorded</source>
            <translation>kayıtlı</translation>
        </message>
        <message>
            <source>CCD rank sets exchanged</source>
            <translation>CCD sıra kümeleri değiştirildi</translation>
        </message>
        <message>
            <source>
= cache mode gives these cores the same rank, so their order is not known yet.
One visit to frequency mode (Optimizations) records it.</source>
            <translation>
= önbellek kipi bu çekirdeklere aynı sırayı verir, bu yüzden sıralamaları henüz bilinmiyor.
Frekans kipine bir kez geçmek (Optimizasyonlar) sıralamayı kaydeder.</translation>
        </message>
        <message>
            <source>
↑ = live cache-mode value (the other CCD is not readable, e.g. parked).</source>
            <translation>
↑ = önbellek kipindeki canlı değer (diğer CCD okunamıyor, örn. park edilmiş).</translation>
        </message>
        <message>
            <source>
★ marks the two best on this CCD.</source>
            <translation>
★ bu CCD’nin en iyi iki çekirdeğini gösterir.</translation>
        </message>
        <message>
            <source>
All cores report the same rank.</source>
            <translation>
Tüm çekirdekler aynı sırayı bildiriyor.</translation>
        </message>
        <message>
            <source>3D V-Cache mode: cache — firmware ranks the V-Cache CCD first. The CPPC column shows it reversed back to the frequency-mode view (each CCD keeps its core order and takes the other CCD's ranks).</source>
            <translation>3D V-Cache kipi: cache — firmware V-Cache CCD'sini öne sıralıyor. CPPC sütunu bunu frekans kipi görünümüne ters çevirerek gösterir (her CCD çekirdek sırasını korur ve diğer CCD'nin sıralarını alır).</translation>
        </message>
        <message>
            <source>3D V-Cache mode: %1 — CPPC column shows the live ranking and records it for cache mode.</source>
            <translation>3D V-Cache kipi: %1 — CPPC sütunu canlı sıralamayı gösterir ve cache kipi için kaydeder.</translation>
        </message>
        <message>
            <source>On</source>
            <translation>Açık</translation>
        </message>
        <message>
            <source>Off</source>
            <translation>Kapalı</translation>
        </message>
        <message>
            <source>Core total %1 W</source>
            <translation>Çekirdek toplamı %1 W</translation>
        </message>
        <message>
            <source>%1 headroom %2 W</source>
            <translation>%1 boşluk %2 W</translation>
        </message>
        <message>
            <source>none binding</source>
            <translation>etkin sınırlama yok</translation>
        </message>
        <message>
            <source>held by %1</source>
            <translation>%1 ile sınırlanıyor</translation>
        </message>
        <message>
            <source>at limit since start: %1</source>
            <translation>başlangıçtan beri limitte: %1</translation>
        </message>
        <message>
            <source>Limits: %1</source>
            <translation>Limitler: %1</translation>
        </message>
        <message>
            <source>%1 (PM table %2)</source>
            <translation>%1 (PM tablosu %2)</translation>
        </message>
        <message>
            <source>Ryzen recording saved.</source>
            <translation>Ryzen kaydı kaydedildi.</translation>
        </message>
        <message>
            <source>Wait for the VID + power monitor to receive a sample before recording.</source>
            <translation>Kayda başlamadan önce VID ve güç izleyicisinin ilk ölçümü almasını bekleyin.</translation>
        </message>
        <message>
            <source>JSON Lines files (*.jsonl)</source>
            <translation>JSON Lines dosyaları (*.jsonl)</translation>
        </message>
        <message>
            <source>Record Ryzen telemetry</source>
            <translation>Ryzen telemetrisini kaydet</translation>
        </message>
        <message>
            <source>CSV files (*.csv)</source>
            <translation>CSV dosyaları (*.csv)</translation>
        </message>
        <message>
            <source>Could not create the Ryzen recording. %1</source>
            <translation>Ryzen kaydı oluşturulamadı. %1</translation>
        </message>
        <message>
            <source>Stop recording</source>
            <translation>Kaydı durdur</translation>
        </message>
        <message>
            <source>Recording Ryzen telemetry.</source>
            <translation>Ryzen telemetrisi kaydediliyor.</translation>
        </message>
        <message>
            <source>Ryzen recording stopped. %1</source>
            <translation>Ryzen kaydı durduruldu. %1</translation>
        </message>
        <message>
            <source>pkexec or ryzen-curve-optimizer-helper not found</source>
            <translation>pkexec veya ryzen-curve-optimizer-helper bulunamadı</translation>
        </message>
        <message>
            <source>installed ryzen-curve-optimizer-helper predates the monitor — reinstall</source>
            <translation>kurulu ryzen-curve-optimizer-helper bu izleyiciden eski — yeniden kurun</translation>
        </message>
        <message>
            <source>authorization dismissed</source>
            <translation>yetkilendirme iptal edildi</translation>
        </message>
        <message>
            <source>polkit did not authorize the monitor</source>
            <translation>polkit izleyiciye yetki vermedi</translation>
        </message>
    </context>
    <context>
        <name>SmuTelemetryTab</name>
        <message>
            <source>Candidate mapping · %1</source>
            <translation>Aday eşleme · %1</translation>
        </message>
        <message>
            <source>No new SMU sample received.</source>
            <translation>Yeni SMU örneği alınamadı.</translation>
        </message>
        <message>
            <source>SMU Telemetry</source>
            <translation>SMU Telemetrisi</translation>
        </message>
        <message>
            <source>Groups</source>
            <translation>Gruplar</translation>
        </message>
        <message>
            <source>Retry</source>
            <translation>Yeniden dene</translation>
        </message>
        <message>
            <source>Overview</source>
            <translation>Genel bakış</translation>
        </message>
        <message>
            <source>Power and Limits</source>
            <translation>Güç ve limitler</translation>
        </message>
        <message>
            <source>Power Breakdown</source>
            <translation>Güç dağılımı</translation>
        </message>
        <message>
            <source>Supply Rails</source>
            <translation>Besleme hatları</translation>
        </message>
        <message>
            <source>Voltages</source>
            <translation>Voltajlar</translation>
        </message>
        <message>
            <source>Clocks</source>
            <translation>Saatler</translation>
        </message>
        <message>
            <source>Cores</source>
            <translation>Çekirdekler</translation>
        </message>
        <message>
            <source>Reset to default</source>
            <translation>Varsayılana dön</translation>
        </message>
        <message>
            <source>candidate</source>
            <translation>aday</translation>
        </message>
        <message>
            <source>Candidate mapping</source>
            <translation>Aday eşleme</translation>
        </message>
        <message>
            <source>Hide %1</source>
            <translation>%1 grubunu gizle</translation>
        </message>
        <message>
            <source>Unknown CPU model</source>
            <translation>Bilinmeyen CPU modeli</translation>
        </message>
        <message>
            <source>Live</source>
            <translation>Canlı</translation>
        </message>
        <message>
            <source>Sensor</source>
            <translation>Sensör</translation>
        </message>
        <message>
            <source>Reading</source>
            <translation>Anlık değer</translation>
        </message>
        <message>
            <source>Limit</source>
            <translation>Sınır</translation>
        </message>
        <message>
            <source>Hotspot (°C)</source>
            <translation>Sıcak nokta (°C)</translation>
        </message>
        <message>
            <source>Rail</source>
            <translation>Hat</translation>
        </message>
        <message>
            <source>Power (W)</source>
            <translation>Güç (W)</translation>
        </message>
        <message>
            <source>Socket</source>
            <translation>Soket</translation>
        </message>
        <message>
            <source>Voltage (V)</source>
            <translation>Voltaj (V)</translation>
        </message>
        <message>
            <source>Current (A)</source>
            <translation>Akım (A)</translation>
        </message>
        <message>
            <source>VRM (°C)</source>
            <translation>VRM (°C)</translation>
        </message>
        <message>
            <source>Core VID (V)</source>
            <translation>Çekirdek VID (V)</translation>
        </message>
        <message>
            <source>Peak core VID (V)</source>
            <translation>En yüksek çekirdek VID (V)</translation>
        </message>
        <message>
            <source>Current</source>
            <translation>Anlık</translation>
        </message>
        <message>
            <source>Average</source>
            <translation>Ortalama</translation>
        </message>
        <message>
            <source>Memory (MT/s)</source>
            <translation>Bellek (MT/s)</translation>
        </message>
        <message>
            <source>Twice MCLK: DDR transfers twice per clock.</source>
            <translation>MCLK'nin iki katı: DDR her saat döngüsünde iki aktarım yapar.</translation>
        </message>
        <message>
            <source>Reserved</source>
            <translation>Ayrılmış</translation>
        </message>
        <message>
            <source>Slot</source>
            <translation>Yuva</translation>
        </message>
        <message>
            <source>Temp (°C)</source>
            <translation>Sıc. (°C)</translation>
        </message>
        <message>
            <source>Clock (GHz)</source>
            <translation>Saat (GHz)</translation>
        </message>
        <message>
            <source>Effective (GHz)</source>
            <translation>Efektif (GHz)</translation>
        </message>
        <message>
            <source>Cap (GHz)</source>
            <translation>Tavan (GHz)</translation>
        </message>
        <message>
            <source>Core power candidate (W)</source>
            <translation>Çekirdek gücü adayı (W)</translation>
        </message>
        <message>
            <source>Core boost limit candidate (GHz)</source>
            <translation>Çekirdek boost tavanı adayı (GHz)</translation>
        </message>
        <message>
            <source>SMU slots %1–%2</source>
            <translation>SMU yuvaları %1–%2</translation>
        </message>
        <message>
            <source>Raw PM Table</source>
            <translation>Ham PM tablosu</translation>
        </message>
        <message>
            <source>No sample yet</source>
            <translation>Henüz örnek yok</translation>
        </message>
        <message>
            <source>Little-endian 32-bit words. Float32 shows the same bits interpreted as a float.</source>
            <translation>Little-endian 32 bit sözcükler. Float32 sütunu aynı bitlerin kayan noktalı yorumunu gösterir.</translation>
        </message>
        <message>
            <source>Waiting for an SMU sample…</source>
            <translation>SMU örneği bekleniyor…</translation>
        </message>
        <message>
            <source>SMU telemetry paused.</source>
            <translation>SMU telemetrisi duraklatıldı.</translation>
        </message>
        <message>
            <source>Offset</source>
            <translation>Ofset</translation>
        </message>
        <message>
            <source>Raw hex</source>
            <translation>Ham hex</translation>
        </message>
        <message>
            <source>Live SMU telemetry is disabled in this session.</source>
            <translation>Bu oturumda canlı SMU telemetrisi devre dışı.</translation>
        </message>
        <message>
            <source>pkexec or ryzen-curve-optimizer-helper is unavailable.</source>
            <translation>pkexec veya ryzen-curve-optimizer-helper kullanılamıyor.</translation>
        </message>
        <message>
            <source>The installed Ryzen helper does not support SMU telemetry.</source>
            <translation>Kurulu Ryzen yardımcısı SMU telemetrisini desteklemiyor.</translation>
        </message>
        <message>
            <source>Invalid SMU telemetry response.</source>
            <translation>Geçersiz SMU telemetri yanıtı.</translation>
        </message>
        <message>
            <source>SMU telemetry is unavailable. %1</source>
            <translation>SMU telemetrisi kullanılamıyor. %1</translation>
        </message>
        <message>
            <source>The Ryzen helper stopped unexpectedly.</source>
            <translation>Ryzen yardımcısı beklenmedik şekilde durdu.</translation>
        </message>
        <message>
            <source>Authorization was dismissed.</source>
            <translation>Yetkilendirme iptal edildi.</translation>
        </message>
        <message>
            <source>Polkit did not authorize SMU telemetry.</source>
            <translation>Polkit, SMU telemetrisi için izin vermedi.</translation>
        </message>
        <message>
            <source>SMU telemetry stream ended (exit code %1).</source>
            <translation>SMU telemetri akışı sona erdi (çıkış kodu %1).</translation>
        </message>
        <message>
            <source>Could not start the Ryzen helper. %1</source>
            <translation>Ryzen yardımcısı başlatılamadı. %1</translation>
        </message>
        <message>
            <source>Stale sample from %1 (PM table %2)</source>
            <translation>%1 zamanındaki eski örnek (PM tablosu %2)</translation>
        </message>
        <message>
            <source>PM table %1 · %2 bytes · %3</source>
            <translation>PM tablosu %1 · %2 bayt · %3</translation>
        </message>
        <message>
            <source>PM table version %1</source>
            <translation>PM tablo sürümü %1</translation>
        </message>
        <message>
            <source>Sample at %1</source>
            <translation>Örnek zamanı %1</translation>
        </message>
        <message>
            <source>The ryzen_smu driver was not found.</source>
            <translation>ryzen_smu sürücüsü bulunamadı.</translation>
        </message>
        <message>
            <source>The driver does not expose %1.</source>
            <translation>Sürücü %1 dosyasını sunmuyor.</translation>
        </message>
        <message>
            <source>Permission denied reading %1.</source>
            <translation>%1 okumak için izin yetersiz.</translation>
        </message>
        <message>
            <source>The PM table changed during reading. Waiting for the next sample.</source>
            <translation>PM tablosu okuma sırasında değişti. Sonraki örnek bekleniyor.</translation>
        </message>
        <message>
            <source>Read %1 bytes for the PM table version. Expected 4.</source>
            <translation>PM tablo sürümü için %1 bayt okundu. Beklenen boyut 4 bayt.</translation>
        </message>
        <message>
            <source>Unsupported PM table version. Expected 0x00621202.</source>
            <translation>PM tablo sürümü desteklenmiyor. Beklenen sürüm 0x00621202.</translation>
        </message>
        <message>
            <source>Read %1 bytes for the PM table. Expected 2452.</source>
            <translation>PM tablosu için %1 bayt okundu. Beklenen boyut 2452 bayt.</translation>
        </message>
        <message>
            <source>Could not read %1. %2</source>
            <translation>%1 okunamadı. %2</translation>
        </message>
        <message>
            <source>PPT Fast limit %1</source>
            <translation>Hızlı PPT limiti %1</translation>
        </message>
        <message>
            <source>%1% of limit</source>
            <translation>Limit kullanımı %%1</translation>
        </message>
        <message>
            <source>The installed Ryzen helper does not report raw PM table words.</source>
            <translation>Kurulu Ryzen yardımcısı ham PM tablosunu sunmuyor.</translation>
        </message>
    </context>
    <context>
        <name>TrialBar</name>
        <message>
            <source>Trial apply</source>
            <translation>Deneme olarak uygula</translation>
        </message>
        <message>
            <source>After every successful apply, revert to stock in %1 s unless you press Keep.
For testing a new curve: if the screen glitches or a game hangs, just wait.</source>
            <translation>Koru’ya basmazsanız her başarılı uygulamadan %1 sn sonra varsayılan ayarlara dönülür.
Yeni bir eğriyi denerken ekran bozulursa veya oyun donarsa sürenin dolmasını bekleyin.</translation>
        </message>
        <message>
            <source>The helper restores the previous curve when the trial expires unless you press Keep.</source>
            <translation>Koru düğmesine basmazsanız deneme süresi dolduğunda yardımcı program önceki eğriyi geri yükler.</translation>
        </message>
        <message>
            <source>Keep</source>
            <translation>Koru</translation>
        </message>
        <message>
            <source>Revert now</source>
            <translation>Şimdi geri al</translation>
        </message>
        <message>
            <source>Testing — back to stock in %1 s unless you keep it.</source>
            <translation>Test ediliyor — korumazsanız %1 sn içinde stok değerlere dönüş istenecek.</translation>
        </message>
        <message>
            <source>Trial active. The helper will restore the previous curve at expiry.</source>
            <translation>Deneme sürüyor. Süre dolduğunda yardımcı program önceki eğriyi geri yükleyecek.</translation>
        </message>
        <message>
            <source>Trial expired. Checking restoration…</source>
            <translation>Deneme süresi doldu. Geri yükleme denetleniyor…</translation>
        </message>
        <message>
            <source>Testing — previous curve restored in %1 s unless you keep it.</source>
            <translation>Deneme sürüyor. Eğriyi korumazsanız %1 sn sonra önceki eğri geri yüklenecek.</translation>
        </message>
        <message>
            <source>Keep requested; see the curve panel for the result.</source>
            <translation>Eğrinin korunması istendi. Sonuç için eğri paneline bakın.</translation>
        </message>
        <message>
            <source>Revert requested; see the curve panel for the result.</source>
            <translation>Geri dönüş istendi; sonuç için eğri paneline bakın.</translation>
        </message>
        <message>
            <source>Kept.</source>
            <translation>Korundu.</translation>
        </message>
        <message>
            <source>Revert unavailable: no reset callback.</source>
            <translation>Geri dönüş kullanılamıyor: sıfırlama işlevi yok.</translation>
        </message>
    </context>
    <context>
        <name>coarchive</name>
        <message>
            <source>Unknown or different CPU topology. Per-core comparison is unavailable.</source>
            <translation>CPU topolojisi bilinmiyor veya farklı. Çekirdek başına karşılaştırma yapılamıyor.</translation>
        </message>
        <message>
            <source>Missing or ambiguous core identity.</source>
            <translation>Eksik veya belirsiz çekirdek kimliği.</translation>
        </message>
        <message>
            <source>Recorded offsets only; this is not a stability comparison.</source>
            <translation>Yalnız kaydedilen ofsetler; bu bir kararlılık karşılaştırması değildir.</translation>
        </message>
        <message>
            <source>BIOS versions differ.</source>
            <translation>BIOS sürümleri farklı.</translation>
        </message>
        <message>
            <source>Search modes differ.</source>
            <translation>Arama modları farklı.</translation>
        </message>
        <message>
            <source>No recorded offset differences.</source>
            <translation>Kaydedilen ofset farkı yok.</translation>
        </message>
    </context>
    <context>
        <name>coevidence</name>
        <message>
            <source>memory controller (UMC)</source>
            <translation>bellek denetleyicisi (UMC)</translation>
        </message>
        <message>
            <source>Data Fabric (Infinity Fabric)</source>
            <translation>Data Fabric (Infinity Fabric)</translation>
        </message>
        <message>
            <source>SMU (power management)</source>
            <translation>SMU (güç yönetimi)</translation>
        </message>
        <message>
            <source>corrected-error counter %1 of CPU %2 moved</source>
            <translation>CPU %2 için %1 düzeltilmiş hata sayacı arttı</translation>
        </message>
        <message>
            <source> Lockup reports (not used to blame): CPU %1.</source>
            <translation> Kilitlenme raporları (suçlamada kullanılmaz): CPU %1.</translation>
        </message>
        <message>
            <source>No machine-check record names a CPU of this search.</source>
            <translation>Hiçbir machine check kaydı bu aramanın bir CPU’sunu göstermiyor.</translation>
        </message>
        <message>
            <source>Machine check in a shared unit (%1): RAM / fabric as likely as a core; no core blamed.</source>
            <translation>Paylaşılan bir birimde machine check (%1): RAM / fabric da bir çekirdek kadar olası; hiçbir çekirdek suçlanmadı.</translation>
        </message>
        <message>
            <source>Machine checks on several cores (%1): ambiguous, no core blamed.</source>
            <translation>Birden çok çekirdekte machine check (%1): belirsiz, hiçbir çekirdek suçlanmadı.</translation>
        </message>
        <message>
            <source>Machine check on %1, which was at stock: not the Curve Optimizer; no core blamed.</source>
            <translation>Stock’taki %1 üzerinde machine check: neden Curve Optimizer değil; hiçbir çekirdek suçlanmadı.</translation>
        </message>
        <message>
            <source>Machine check(s) on %1 (at %2) in its own core units: that core is blamed.</source>
            <translation>%1 (%2 değerinde) kendi çekirdek birimlerinde machine check: bu çekirdek suçlandı.</translation>
        </message>
    </context>
    <context>
        <name>curvevalues</name>
        <message>
            <source>All cores: %1</source>
            <translation>Tüm çekirdekler: %1</translation>
        </message>
        <message>
            <source>CCD%1 CCX%2 core %3: %4</source>
            <translation>CCD%1 CCX%2 çekirdek %3: %4</translation>
        </message>
        <message>
            <source>CCD%1 core %2: %3</source>
            <translation>CCD%1 çekirdek %2: %3</translation>
        </message>
        <message>
            <source>V/F curve: %1 points (%2 to %3), offsets %4 to %5 MHz</source>
            <translation>V/F eğrisi: %1 nokta (%2 - %3), ofsetler %4 - %5 MHz</translation>
        </message>
    </context>
    <context>
        <name>diagsrc</name>
        <message>
            <source>record too large</source>
            <translation>kayıt çok büyük</translation>
        </message>
        <message>
            <source>cannot create %1</source>
            <translation>%1 oluşturulamıyor</translation>
        </message>
        <message>
            <source>could not write %1</source>
            <translation>%1 yazılamadı</translation>
        </message>
    </context>
    <context>
        <name>privileged</name>
        <message>
            <source>Unavailable during CO Search.</source>
            <translation>CO Araması sırasında kullanılamaz.</translation>
        </message>
        <message>
            <source>Running</source>
            <translation>Çalışıyor</translation>
        </message>
        <message>
            <source>Timed out; process still tracked</source>
            <translation>Zaman aşımı; süreç hâlâ izleniyor</translation>
        </message>
        <message>
            <source>Owner closed; process still tracked</source>
            <translation>Sahip kapandı; süreç hâlâ izleniyor</translation>
        </message>
        <message>
            <source>Exited; outcome unknown</source>
            <translation>Sonlandı; sonuç bilinmiyor</translation>
        </message>
        <message>
            <source>Exited; helper reported OK (not independent verification)</source>
            <translation>Sonlandı; yardımcı başarılı bildirdi (bağımsız doğrulama değil)</translation>
        </message>
        <message>
            <source>Exited; helper reported failure</source>
            <translation>Sonlandı; yardımcı hata bildirdi</translation>
        </message>
        <message>
            <source>Failed to start</source>
            <translation>Başlatılamadı</translation>
        </message>
        <message>
            <source>Rejected: conflicting resource reservation</source>
            <translation>Reddedildi: çakışan kaynak rezervasyonu</translation>
        </message>
        <message>
            <source>CO Search session</source>
            <translation>CO Arama oturumu</translation>
        </message>
        <message>
            <source>pkexec was not found. Install polkit.</source>
            <translation>pkexec bulunamadı. polkit paketini kurun.</translation>
        </message>
        <message>
            <source>helper not found: %1</source>
            <translation>yardımcı bulunamadı: %1</translation>
        </message>
        <message>
            <source>A conflicting operation is still running; no helper was started.</source>
            <translation>Çakışan işlem hâlâ çalışıyor; yardımcı program başlatılmadı.</translation>
        </message>
        <message>
            <source>the helper did not finish in time. If an authorization dialog is still open, close it and try again. Otherwise the helper may still be finishing in the background (it stops on its own within a few minutes): check the current values before retrying.</source>
            <translation>yardımcı zamanında bitmedi. Bir yetkilendirme penceresi hâlâ açıksa kapatıp yeniden deneyin. Aksi hâlde yardımcı arka planda bitmeye devam ediyor olabilir (birkaç dakika içinde kendiliğinden durur): yeniden denemeden önce güncel değerleri kontrol edin.</translation>
        </message>
        <message>
            <source>could not start pkexec: %1</source>
            <translation>pkexec başlatılamadı: %1</translation>
        </message>
        <message>
            <source>The helper timed out; it has now exited, but its result is unknown.</source>
            <translation>Yardımcı zaman aşımına uğradı; artık sonlandı, ancak sonucu bilinmiyor.</translation>
        </message>
        <message>
            <source>The helper crashed or exceeded the reply size limit; its result is unknown.</source>
            <translation>Yardımcı program çöktü veya yanıt boyutu sınırını aştı; sonucu bilinmiyor.</translation>
        </message>
        <message>
            <source>The helper reported success but exited with code %1; its result is unknown.</source>
            <translation>Yardımcı program başarı bildirdi ancak %1 koduyla çıktı; sonucu bilinmiyor.</translation>
        </message>
        <message>
            <source>the authorization request was dismissed.</source>
            <translation>yetkilendirme isteği kapatıldı.</translation>
        </message>
        <message>
            <source>polkit did not authorize this action.</source>
            <translation>polkit bu işleme izin vermedi.</translation>
        </message>
        <message>
            <source>polkit did not authorize this action: %1</source>
            <translation>polkit bu işleme izin vermedi: %1</translation>
        </message>
        <message>
            <source>This helper is outside %1, so the pinned polkit actions do not apply to it.</source>
            <translation>Bu yardımcı %1 dışında olduğundan sabitlenmiş polkit eylemleri ona uygulanmaz.</translation>
        </message>
        <message>
            <source>helper exited with code %1.</source>
            <translation>yardımcı %1 koduyla çıktı.</translation>
        </message>
    </context>
    <context>
        <name>profilediff</name>
        <message>
            <source>All-core CO</source>
            <translation>Tüm çekirdek CO</translation>
        </message>
        <message>
            <source>Curve offset</source>
            <translation>Eğri ofseti</translation>
        </message>
        <message>
            <source>Physical cores</source>
            <translation>Fiziksel çekirdekler</translation>
        </message>
        <message>
            <source>Firmware limits</source>
            <translation>Firmware sınırları</translation>
        </message>
        <message>
            <source>CPU PL1 (W)</source>
            <translation>CPU PL1 (W)</translation>
        </message>
        <message>
            <source>CPU PL2 (W)</source>
            <translation>CPU PL2 (W)</translation>
        </message>
        <message>
            <source>CPU PL3 (W)</source>
            <translation>CPU PL3 (W)</translation>
        </message>
        <message>
            <source>CPU cross-load limit (W)</source>
            <translation>CPU ortak yük sınırı (W)</translation>
        </message>
        <message>
            <source>CPU temperature (°C)</source>
            <translation>CPU sıcaklığı (°C)</translation>
        </message>
        <message>
            <source>GPU temperature (°C)</source>
            <translation>GPU sıcaklığı (°C)</translation>
        </message>
        <message>
            <source>GPU cTGP (W)</source>
            <translation>GPU cTGP (W)</translation>
        </message>
        <message>
            <source>GPU Dynamic Boost ceiling (W)</source>
            <translation>GPU Dynamic Boost üst sınırı (W)</translation>
        </message>
        <message>
            <source>GPU Dynamic Boost floor (W)</source>
            <translation>GPU Dynamic Boost alt sınırı (W)</translation>
        </message>
        <message>
            <source>Fan curve</source>
            <translation>Fan eğrisi</translation>
        </message>
        <message>
            <source>Full-speed fans</source>
            <translation>Tam hızlı fanlar</translation>
        </message>
        <message>
            <source>Context ID</source>
            <translation>Bağlam kimliği</translation>
        </message>
        <message>
            <source>Session ID</source>
            <translation>Oturum kimliği</translation>
        </message>
        <message>
            <source>Reference runs</source>
            <translation>Referans denemeleri</translation>
        </message>
        <message>
            <source>Runs</source>
            <translation>Denemeler</translation>
        </message>
        <message>
            <source>Weak measurements</source>
            <translation>Zayıf ölçümler</translation>
        </message>
        <message>
            <source>Dropped measurements</source>
            <translation>Atılan ölçümler</translation>
        </message>
        <message>
            <source>Refused measurements</source>
            <translation>Reddedilen ölçümler</translation>
        </message>
        <message>
            <source>Noise (recorded objective order)</source>
            <translation>Gürültü (kayıtlı hedef sırası)</translation>
        </message>
        <message>
            <source>Ended early</source>
            <translation>Erken sonlandı</translation>
        </message>
        <message>
            <source>Power waits</source>
            <translation>Güç beklemeleri</translation>
        </message>
        <message>
            <source>Not specified</source>
            <translation>Belirtilmemiş</translation>
        </message>
        <message>
            <source>Unknown</source>
            <translation>Bilinmiyor</translation>
        </message>
        <message>
            <source>Yes</source>
            <translation>Evet</translation>
        </message>
        <message>
            <source>No</source>
            <translation>Hayır</translation>
        </message>
        <message>
            <source>More nested data in exported snapshot</source>
            <translation>Dışa aktarılan görüntüde daha fazla iç içe veri var</translation>
        </message>
        <message>
            <source>Additional entries omitted from view</source>
            <translation>Ek kayıtlar görünüm sınırı nedeniyle gösterilmiyor</translation>
        </message>
        <message>
            <source>Empty</source>
            <translation>Boş</translation>
        </message>
        <message>
            <source>Profile Comparison</source>
            <translation>Profil Karşılaştırma</translation>
        </message>
        <message>
            <source>Saved configuration comparison only. Missing values are not interpreted as zero or reset. No hardware writes.</source>
            <translation>Yalnızca kayıtlı yapılandırma karşılaştırılır. Eksik değerler sıfır veya sıfırlama olarak yorumlanmaz. Donanıma yazılmaz.</translation>
        </message>
        <message>
            <source>Field</source>
            <translation>Alan</translation>
        </message>
        <message>
            <source>Left</source>
            <translation>Sol</translation>
        </message>
        <message>
            <source>Right</source>
            <translation>Sağ</translation>
        </message>
        <message>
            <source>Two readable snapshots are needed.</source>
            <translation>Okunabilir iki kayıt gerekli.</translation>
        </message>
        <message>
            <source>A snapshot could not be read.</source>
            <translation>Anlık kayıt okunamadı.</translation>
        </message>
        <message>
            <source>%1 differing fields; %2 omitted by the display limit.</source>
            <translation>%1 farklı alan; görüntüleme sınırı nedeniyle %2 alan gösterilmedi.</translation>
        </message>
    </context>
    <context>
        <name>ryzenverification</name>
        <message>
            <source>Live CO values verified.</source>
            <translation>Geçerli CO değerleri doğrulandı.</translation>
        </message>
        <message>
            <source>Live CO values changed between reads; verification conflict.</source>
            <translation>Geçerli CO değerleri okumalar arasında değişti; doğrulama çakışması.</translation>
        </message>
        <message>
            <source>Live CO values did not match.</source>
            <translation>Geçerli CO değerleri eşleşmedi.</translation>
        </message>
        <message>
            <source>Possible firmware clamping; the cause is not confirmed.</source>
            <translation>Olası donanım yazılımı kısıtlaması; neden doğrulanmadı.</translation>
        </message>
        <message>
            <source>Three stable bounded readbacks support this inference.</source>
            <translation>Sınırlı ve kararlı üç geri okuma bu çıkarımı destekliyor.</translation>
        </message>
        <message>
            <source>The SMU acknowledged the write; live CO readback is not verified.</source>
            <translation>SMU yazmayı onayladı; geçerli CO geri okuması doğrulanmadı.</translation>
        </message>
        <message>
            <source>Live CO readback is not verified.</source>
            <translation>Geçerli CO geri okuması doğrulanmadı.</translation>
        </message>
        <message>
            <source>CCD%1/S%2: requested %3, observed %4</source>
            <translation>CCD%1/S%2: istenen %3, gözlenen %4</translation>
        </message>
    </context>
    <context>
        <name>theme</name>
        <message>
            <source>Follow KDE Plasma</source>
            <translation>KDE Plasma’yı izle</translation>
        </message>
        <message>
            <source>Custom palette</source>
            <translation>Özel palet</translation>
        </message>
        <message>
            <source>Text</source>
            <translation>Metin</translation>
        </message>
        <message>
            <source>Secondary text</source>
            <translation>İkincil metin</translation>
        </message>
        <message>
            <source>Muted text</source>
            <translation>Soluk metin</translation>
        </message>
        <message>
            <source>Status text</source>
            <translation>Durum metni</translation>
        </message>
        <message>
            <source>Focus / indicator</source>
            <translation>Odak / gösterge</translation>
        </message>
        <message>
            <source>Input placeholder</source>
            <translation>Giriş yer tutucusu</translation>
        </message>
        <message>
            <source>Disabled text (exempt)</source>
            <translation>Devre dışı metin (muaf)</translation>
        </message>
        <message>
            <source>Selection text</source>
            <translation>Seçim metni</translation>
        </message>
        <message>
            <source>Chart mark</source>
            <translation>Grafik işareti</translation>
        </message>
    </context>
    <context>
        <name>unlock::Manager</name>
        <message>
            <source>Unlock</source>
            <translation>Kilidi aç</translation>
        </message>
        <message>
            <source>Set an unlock PIN</source>
            <translation>Kilit PIN'i belirle</translation>
        </message>
        <message>
            <source>Writing new values (curves and power limits) needs an unlock PIN.

Set a 4-digit PIN now? The administrator password is asked once to store it.</source>
            <translation>Yeni değer yazmak (eğriler ve güç sınırları) kilit açma PIN’i gerektirir.

Şimdi 4 haneli bir PIN belirlensin mi? Saklamak için yönetici parolası bir kez sorulur.</translation>
        </message>
        <message>
            <source>Too many wrong PINs: the PIN is disabled. Set a new one (administrator password)?</source>
            <translation>Çok fazla hatalı PIN: PIN devre dışı. Yenisi belirlensin mi (yönetici parolası)?</translation>
        </message>
        <message>
            <source>Too many wrong PINs: try again in %1 s.</source>
            <translation>Çok fazla hatalı PIN: %1 sn sonra tekrar deneyin.</translation>
        </message>
        <message>
            <source>Unlock Ryzen Curve Optimizer</source>
            <translation>Ryzen Curve Optimizer kilidini aç</translation>
        </message>
        <message>
            <source>PIN (4 digits):</source>
            <translation>PIN (4 hane):</translation>
        </message>
        <message>
            <source>The PIN is 4 digits.</source>
            <translation>PIN 4 hanelidir.</translation>
        </message>
        <message>
            <source>Set unlock PIN</source>
            <translation>Kilit PIN'ini belirle</translation>
        </message>
        <message>
            <source>New PIN (4 digits):</source>
            <translation>Yeni PIN (4 hane):</translation>
        </message>
        <message>
            <source>The same PIN again:</source>
            <translation>Aynı PIN tekrar:</translation>
        </message>
        <message>
            <source>The two PINs differ.</source>
            <translation>İki PIN birbirinden farklı.</translation>
        </message>
    </context>
</TS>
