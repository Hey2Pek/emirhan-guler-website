# GitHub + Cloudflare Pages + Natro

Hazırlık tarihi: 10 Ekim 2026. Bu belge yayın kılavuzudur; işlem yapılmış olduğunun kanıtı değildir.

## Proje durumu

- Ana kaynak: `C:\Users\emirh\Desktop\projeler\websitesi`.
- Hedef depo: https://github.com/Hey2Pek/emirhan-guler-website.
- İncelemede `git ls-remote` başarıyla boş sonuç verdi; uzak depoda henüz dal / commit yoktu. Ana klasörde Git deposu bulunmadı. İşlemden önce uzak durum değişmişse mevcut geçmişi koruyarak ilerleyin, force push kullanmayın.
- Astro statik çıktı: `dist/`. Backend, Pages Functions, Worker veya Cloudflare adaptörü gerekmez.
- Üretim adresi: `https://emirhan-guler.com`. Canonical ve alternatif dil metaverileri bu adresi kullanır.
- `.node-version`: Node 22. Paket kilidi depoya dahil edilmeli; `node_modules/`, `dist/`, `.env` dosyaları dahil edilmemeli.
- İlk hazırlık sırasında GitHub push, Cloudflare deploy, özel domain veya Natro nameserver değişikliği yapılmamıştı. Güncel aktarım durumu için `git status -sb` ve `git log -1 --oneline` çıktısını kullanın; aşağıdaki ilk kurulum komutlarını mevcut Git deposunda yeniden çalıştırmayın.

## 1. GitHub'a ilk aktarım

Masaüstündeki ana klasörden, uzak depo hâlâ boşsa:

```powershell
Set-Location -LiteralPath 'C:\Users\emirh\Desktop\projeler\websitesi'
git init -b main
git remote add origin https://github.com/Hey2Pek/emirhan-guler-website.git
git add .gitignore .node-version astro.config.mjs package.json package-lock.json tsconfig.json src public scripts tests README.md AGENTS.md DESIGN.md docs/cloudflare-pages.md ':(exclude)src/assets/emirhan-character.png'
git diff --cached --stat
git commit -m "Prepare portfolio for Cloudflare Pages"
git push -u origin main
```

GitHub oturumunu normal Git Credential Manager veya GitHub Desktop akışıyla açın; token/parolayı dosyaya veya uzak depo URL'sine yazmayın. Uzak depo private kalabilir. Geliştiriciye özel inceleme notları ve ekran görüntüleri bu seçili dosya listesine dahil edilmedi.

## 2. Cloudflare Pages Git bağlantısı

Cloudflare Dashboard → Workers & Pages → Create application → Pages → Import an existing Git repository. Panelde etiketler değişebilir; seçilen ürünün Pages olduğunu doğrulayın.

GitHub hesabını bağlayıp yalnız `emirhan-guler-website` deposuna erişim verin. Cloudflare GitHub uygulaması için erişim yetkilendirmesini hesap sahibi tamamlamalıdır.

| Ayar | Değer |
|---|---|
| Project name | `emirhan-guler-website` (müsaitse) |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Boş / depo kökü |
| Node | `.node-version` üzerinden 22 |

Save and Deploy. İlk başarılı yayında panelin verdiği gerçek `*.pages.dev` adresini açıp ana sayfayı ve iki gizlilik rotasını kontrol edin. Proje adı farklı seçilirse alt alan adı da farklı olur. Sonraki `main` push'ları otomatik üretim yayını tetikler.

## 3. Natro domainini Cloudflare DNS'e bağlama

Domainin kaydı ve yenilemesi Natro'da kalır; domain transferi veya Natro hosting satın alımı gerekmez.

1. Pages projesiyle aynı Cloudflare hesabında Domains → Onboard a domain / Add a domain üzerinden `emirhan-guler.com` ekleyin; Free planı seçin.
2. Mevcut DNS kayıtlarını kontrol edin. Alan adına bağlı e-posta veya başka servis varsa MX, SPF, DKIM, DMARC ve doğrulama kayıtlarını doğru taşıyın; otomatik tarama bütün kayıtları bulmayabilir.
3. Cloudflare'ın bu domaine özel verdiği iki nameserver adresini alın. Örnek adres kullanmayın.
4. Natro Müşteri Paneli → Alan Adı Yönetimi → Aktif Alan Adları → `emirhan-guler.com` → Yönet → DNS Değiştir. Mevcut nameserver adreslerinin yerine Cloudflare'ın verdiği ikisini yazın. Bu işlem bilgisayarın DNS ayarı veya “Özel Name Server oluştur” değildir.
5. DNSSEC mevcutsa nameserver geçişini Cloudflare'ın DNSSEC taşıma talimatına göre yapın; eski DS kaydıyla uyumsuz yeni nameserver kullanmayın. Geçiş sonrasında DNSSEC'i yeni sağlayıcıyla doğru kurun.
6. Cloudflare domain durumunun Active olmasını bekleyin. Nameserver yayılımı anlık olmayabilir; yeni / eski nameserver adreslerini birlikte bırakmayın.

## 4. Pages özel domain

Workers & Pages → proje → Custom domains → Set up a domain → `emirhan-guler.com`.

Cloudflare'ın önerdiği DNS kaydını onaylayın. Domainin Pages projesiyle eşleşmesi ve HTTPS sertifikasının Active olması gerekir. Sadece DNS'e CNAME eklemek, Pages tarafında domain tanımlamanın yerine geçmez.

`www.emirhan-guler.com` için de Custom domains üzerinden kayıt ekleyin; ardından Cloudflare'ın www → apex yönlendirme kılavuzuyla ana domaine yönlendirin. Yol ve sorgu parametrelerini koruyun; gizlilik sayfasına giden bağlantılar ana sayfaya düşmemeli.

## 5. Yayın kontrolü ve AdMob

Gerçek HTTPS domaininde doğrudan açılış ve yenileme kontrolünden sonra kullanılacak adresler:

- Türkçe: https://emirhan-guler.com/apps/colorhop/privacy/
- İngilizce: https://emirhan-guler.com/en/apps/colorhop/privacy/

AdMob Avrupa mesajı editöründe “Düzelt” veya Uygulamalarınız yanındaki kalem → ColorHop → gizlilik politikası URL alanına doğrulanmış adresi ekleyin. Tek URL isteniyorsa dünya çapında kullanım için İngilizce karşılık kullanılabilir; sayfada Türkçe dil geçişi vardır.

Varsayılan dil Türkçe ve ek dil İngilizceyi doğrulayın. Ekran görüntüsündeki izin vermeme seçeneği açık; mesajın hedefleme ve reklam sağlayıcı ayarlarını ayrıca inceleyin. URL eksikliği kalktıktan sonra mesajı yayımlamak ve cihazdaki UMP akışını test etmek ayrı adımlardır. Web sitesinin yayını mesajı otomatik yayımlamaz veya tüm hukuki gereklilikleri tek başına tamamlamaz.

App Store Connect'teki Privacy Policy URL alanını ve oyunun ayarlarında erişilebilir politika bağlantısını da güncelleyin. İncelenen Unity sürümünde oyun içi URL düğmesi henüz yoktu. AdMob app verification / app-ads.txt ayrı bir kurulumdur; gerçek publisher ID sağlanmadan kayıt uydurulmadı.

İletişim formu FormSubmit kullanır. Yeni domainde alıcı etkinleştirmesi / gerçek teslim testi tamamlanmalı; web formunun ayrı aydınlatması ColorHop oyun politikasının kapsamına girmez.

## Ücret ve kaynaklar

Statik site için Pages Free planında aylık 500 build ve proje başına 100 özel domain bulunur. Natro domain yenileme ücreti devam eder; bu işlem domaini ücretsiz hâle getirmez. Hesap planı veya ücretli ürün seçimi yapılmadı.

- Astro / Pages: https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/
- Git bağlantısı: https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
- Limitler: https://developers.cloudflare.com/pages/platform/limits/
- Build / Node sürümü: https://developers.cloudflare.com/pages/configuration/build-image/
- Özel domain: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Nameserver: https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- www yönlendirmesi: https://developers.cloudflare.com/pages/how-to/www-redirect/
- Natro: https://www.natro.com/blog/cloudflare-ile-dns-yonetimi-nasil-yapilir-cloudflare-ne-ise-yarar/
