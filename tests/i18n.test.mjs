import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/i18n.ts', import.meta.url), 'utf8');
const module = { exports: {} };
vm.runInNewContext(ts.transpile(source, { module: ts.ModuleKind.CommonJS }), { exports: module.exports });
const { localizedPath } = module.exports;
const routes = ['/', '/contact/', '/privacy/', '/apps/colorhop/', '/apps/colorhop/privacy/', '/apps/hydra/', '/apps/hydra/privacy/', '/apps/meoword/', '/apps/meoword/privacy/', '/apps/lotus/'];
const pages = new Map();
for (const route of routes) {
  for (const locale of ['tr', 'en']) {
    const path = localizedPath(route, locale);
    pages.set(path, await readFile(new URL(`../dist${path}index.html`, import.meta.url), 'utf8'));
  }
}

test('switching language preserves the route and never duplicates the English prefix', () => {
  for (const route of routes) {
    const english = localizedPath(route, 'en');
    assert.equal(localizedPath(english, 'tr'), route);
    assert.equal(localizedPath(english, 'en'), english);
  }
});

test('all localized static pages declare their language and link to their translated counterpart', () => {
  for (const [path, html] of pages) {
    const locale = path.startsWith('/en/') ? 'en' : 'tr';
    const other = locale === 'tr' ? 'en' : 'tr';
    const peer = localizedPath(path, other);
    assert.ok(html.includes(`<html lang="${locale}">`), path);
    assert.ok(html.includes(`hreflang="${other}" href="https://emirhan-guler.com${peer}"`), path);
    assert.ok(html.includes(`rel="canonical" href="https://emirhan-guler.com${path}"`), path);
    assert.ok(html.includes(`href="${peer}" data-language-link`), path);
    assert.doesNotMatch(html, /yakında|coming soon/i);
  }
});

test('internal links resolve, section targets exist and navigation stays in the selected language', async () => {
  for (const [path, html] of pages) {
    const locale = path.startsWith('/en/') ? 'en' : 'tr';
    for (const [tag, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
      if (!href.startsWith('/') && !href.startsWith('#')) continue;
      const target = new URL(href, `https://example.com${path}`);
      if (/\.(webp|png|pdf)$/.test(target.pathname)) {
        await access(new URL(`../dist${target.pathname}`, import.meta.url));
        continue;
      }
      const targetHtml = pages.get(target.pathname);
      assert.ok(targetHtml, `${path} -> ${href}`);
      if (target.hash) assert.ok(targetHtml.includes(`id="${target.hash.slice(1)}"`), href);
      if (!tag.includes('data-language-link')) {
        assert.equal(target.pathname.startsWith('/en/'), locale === 'en', `${path} -> ${href}`);
      }
    }
  }
});

test('English contact page includes translated form labels and runtime feedback', () => {
  const html = pages.get('/en/contact/');
  assert.match(html, /Your name/);
  assert.match(html, /Your message/);
  assert.match(html, /Sending…/);
  assert.match(html, /Your message could not be sent/);
  assert.doesNotMatch(html, /İletişim|Mesajınız|isteğe bağlı/);
});

test('ColorHop routes render the real page, privacy policy and all image assets', async () => {
  for (const locale of ['tr', 'en']) {
    const appPath = localizedPath('/apps/colorhop/', locale);
    const html = pages.get(appPath);
    assert.match(html, /class="ch-hero"/);
    assert.match(html, /src="\/apps\/colorhop\/home.webp"/);
    assert.equal((html.match(/class="ch-shot"/g) ?? []).length, 7);
    for (const name of ['01-match', '02-guides', '03-challenge', '04-boosters', '05-skins', '06-worlds', '07-daily']) {
      assert.ok(html.includes(`src="/apps/colorhop/${locale}/${name}.webp"`));
      assert.ok(html.includes(`/apps/colorhop/${locale}/${name}-480.webp 480w`));
      await access(new URL(`../dist/apps/colorhop/${locale}/${name}-480.webp`, import.meta.url));
    }
    const otherLocale = locale === 'tr' ? 'en' : 'tr';
    assert.ok(!html.includes(`/apps/colorhop/${otherLocale}/`));
    assert.doesNotMatch(html, /src="\/apps\/colorhop\/(layers|gameplay|journey|portals)\.webp"/);
    assert.ok(html.includes(`href="${localizedPath('/apps/colorhop/privacy/', locale)}"`));
    assert.match(html, /href="#how-to-play"/);
    assert.doesNotMatch(html, /href=""/);
    const privacyHtml = pages.get(localizedPath('/apps/colorhop/privacy/', locale));
    assert.match(privacyHtml, /id="advertising"/);
    assert.match(privacyHtml, /Google AdMob/);
    for (const [, src] of (html + privacyHtml).matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
      await access(new URL(`../dist${src}`, import.meta.url));
    }
    assert.match(pages.get(localizedPath('/', locale)), /src="\/apps\/colorhop\/icon.webp"/);
  }
});

test('Hydra uses its real logo, translated product page, and a separate privacy policy', async () => {
  for (const locale of ['tr', 'en']) {
    const html = pages.get(localizedPath('/apps/hydra/', locale));
    assert.match(html, /id="how-it-works"/);
    assert.match(html, /id="ch-gallery"/);
    assert.ok(html.includes(`src="/apps/hydra/${locale}/daily-water.webp"`));
    assert.equal((html.match(/class="ch-shot"/g) ?? []).length, 6);
    for (const name of ['daily-water', 'log-water', 'water-plan', 'workout', 'progress', 'badges']) {
      assert.ok(html.includes(`src="/apps/hydra/${locale}/${name}.webp"`));
      assert.ok(html.includes(`/apps/hydra/${locale}/${name}-480.webp 480w`));
      await access(new URL(`../dist/apps/hydra/${locale}/${name}-480.webp`, import.meta.url));
    }
    const otherLocale = locale === 'tr' ? 'en' : 'tr';
    assert.ok(!html.includes(`/apps/hydra/${otherLocale}/`));
    assert.match(html, locale === 'tr' ? /Serini büyüt, rozetlerini kazan/ : /Build your streak\. Earn your badges\./);
    assert.match(html, /href="#how-it-works"/);
    assert.ok(html.includes(`href="${localizedPath('/apps/hydra/privacy/', locale)}"`));
    const storeUrl = locale === 'tr'
      ? 'https://apps.apple.com/tr/app/hydra/id6776209975?l=tr'
      : 'https://apps.apple.com/us/app/hydra-my-water-routine/id6776209975';
    const badge = [...html.matchAll(/<a\b[^>]*class="app-store-badge"[^>]*>\s*<img\b[^>]*>/g)];
    assert.equal(badge.length, 1, 'Reuse ColorHop’s single hero download badge.');
    assert.ok(badge[0][0].includes(`href="${storeUrl}"`));
    assert.ok(badge[0][0].includes(`src="/badges/app-store-${locale}.svg"`));
    assert.match(badge[0][0], /target="_blank" rel="noopener noreferrer"/);
    assert.match(html, /class="ch-store-link"/);
    assert.doesNotMatch(html, /product-icon-visual|href=""/);
    assert.doesNotMatch(html, /WeatherKit|App Group|weekend schedule|hafta sonu düzeni/i);
    const policy = pages.get(localizedPath('/apps/hydra/privacy/', locale));
    assert.match(policy, /Open-Meteo/);
    assert.match(policy, /id="location"/);
    assert.match(policy, /id="children"/);
    assert.match(policy, /id="audience"/);
    assert.match(policy, /id="health-limits"/);
    assert.match(policy, /id="upcoming-ios"/);
    assert.match(policy, /Apple WeatherKit/);
    assert.match(policy, /Apple MapKit/);
    assert.match(policy, /App Group/);
    assert.match(policy, locale === 'tr' ? /henüz App Store sürümüne eklenmemiştir/ : /have not yet been added to the App Store version/);
    assert.match(policy, locale === 'tr' ? /30 günlük sınır yoktur/ : /has no 30-day limit/);
    assert.doesNotMatch(policy, /Günlük geçmiş son 30 kayıtlı günü saklar|Daily history retains the last 30 recorded days/);
    assert.match(policy, locale === 'tr' ? /Yaş, cinsiyet, isteğe bağlı kilo ve boy/ : /Age, gender, optional weight and height/);
    assert.match(policy, locale === 'tr' ? /şehir araması/ : /city search/);
    assert.match(policy, locale === 'tr' ? /90 gün/ : /90 days/);
    assert.match(policy, locale === 'tr' ? /değiştirilebilir bir başlangıç su hedefi/ : /changeable starting water estimate/);
    assert.doesNotMatch(policy, /18 yaş ve üzerindeki yetişkinler|adults aged 18 and over|Türkiye ve Amerika Birleşik Devletleri|Türkiye and the United States|does not request age|yaş bilgisi istemez/);
    assert.match(html, /Android/);
    assert.doesNotMatch(html, /tahmini ek sıvı|additional fluid estimate|İçecek ve egzersiz kayıtlarını|Keep drink and workout entries/);
    assert.match(pages.get(localizedPath('/', locale)), /src="\/apps\/hydra\/icon.png"/);
    for (const [, src] of (html + policy).matchAll(/<img\b[^>]*src="([^"]+)"/g)) await access(new URL(`../dist${src}`, import.meta.url));
  }
});

test('Meoword renders its real product page, translated privacy policy, and all image assets', async () => {
  for (const locale of ['tr', 'en']) {
    const html = pages.get(localizedPath('/apps/meoword/', locale));
    assert.match(html, /class="ch-hero"/);
    assert.match(html, /src="\/apps\/meoword\/wordmark.webp"/);
    assert.match(html, /src="\/apps\/meoword\/home.webp"/);
    assert.equal((html.match(/class="ch-shot"/g) ?? []).length, 7);
    const shots = locale === 'tr'
      ? ['01-oynanis', '02-sozluk', '03-gunluk', '04-hizli-pati', '05-ana-ekran', '06-gorevler', '07-magaza']
      : ['01-gameplay', '02-dictionary', '03-daily', '04-blitz', '05-home', '06-missions', '07-shop'];
    for (const name of shots) {
      assert.ok(html.includes(`src="/apps/meoword/${locale}/${name}.webp"`));
      assert.ok(html.includes(`/apps/meoword/${locale}/${name}-480.webp 480w`));
      await access(new URL(`../dist/apps/meoword/${locale}/${name}-480.webp`, import.meta.url));
    }
    const otherLocale = locale === 'tr' ? 'en' : 'tr';
    assert.ok(!html.includes(`/apps/meoword/${otherLocale}/`));
    assert.ok(html.includes(`href="${localizedPath('/apps/meoword/privacy/', locale)}"`));
    assert.match(pages.get(localizedPath('/', locale)), /src="\/apps\/meoword\/icon.webp"/);
    const policy = pages.get(localizedPath('/apps/meoword/privacy/', locale));
    assert.match(policy, /id="game-data"/);
    assert.match(policy, /id="children"/);
    for (const [, src] of (html + policy).matchAll(/<img\b[^>]*src="([^"]+)"/g)) await access(new URL(`../dist${src}`, import.meta.url));
  }
});
