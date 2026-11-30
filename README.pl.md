# Atelier de verificare

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Wersja: 0.2.1 · Ostatnia aktualizacja: 22 listopada 2026

🌐 https://atelier-verificare.chiuta.ro

> Zestaw narzędzi weryfikacyjnych dla dziennikarzy, działający przede wszystkim lokalnie: pochodzenie obrazów, metadane, odnośniki i domeny.

Trade-free (bez handlu): bez śledzenia, bez reklam, bez kont, działa offline.

## Status

Alfa, użyteczna: jedenaście kontroli (dziewięć offline, dwie na żądanie przez sieć) działa w jednym pliku `index.html` (otwórz go offline, serwer nie jest potrzebny). Kontrola to deskryptor w `data/checks/` plus wtyczka w `checks/`; to, czego te kontrole nie potrafią udowodnić, wymieniono poniżej.

## Co robi

- Dodawaj obrazy, filmy, odnośniki, domeny lub wklejony tekst (przeciągnij i upuść, wybór pliku, wklejanie) i uruchamiaj kontrole dla każdego elementu; nic nie jest przesyłane.
- Struktura pliku: rzeczywisty typ na podstawie zawartości, niezgodność z rozszerzeniem, wymiary, dane dołączone za końcem pliku, szacunkowa jakość JPEG, ucięcie oraz SHA-256, aby później móc wykazać, że kopia, którą analizowano, jest tą, którą otrzymano.
- Inspektor EXIF: aparat, obiektyw, oprogramowanie (i czy wymienia edytor obrazów), daty i strefa czasowa, modyfikacja późniejsza niż wykonanie zdjęcia, pozycja GPS, osadzona miniatura i niezgodności rozmiarów, numery seryjne.
- Inne osadzone metadane: XMP (narzędzie, historia edycji, zadeklarowane źródło AI), pola prasowe IPTC, komentarze JPEG oraz pola tekstowe PNG zgodne z wynikami generatorów obrazów AI.
- Content Credentials (C2PA): odczytuje manifesty (kto podpisał, czym, jakie akcje, deklaracje dotyczące AI) w plikach JPEG, PNG, WebP, MP4, MOV, HEIC i AVIF; odczytuje je, ale nie weryfikuje podpisów.
- Analiza poziomu błędu (error-level analysis) dla JPEG, z mapą, którą można zapisać jako PNG; metadane wideo (kontener, daty, zapisana lokalizacja, ślady ponownego kodowania); klatki kluczowe wyodrębniane lokalnie do wyszukiwania obrazem.
- Anatomia odnośnika (sztuczka ze znakiem `@`, litery podobne wyglądem, adresy IP, skracacze, parametry śledzące) i higiena tekstu (niewidoczne znaki, znaki sterujące kierunkiem tekstu, litery podobne wyglądem), bez otwierania czegokolwiek.
- Dwie opcjonalne kontrole sieciowe, dopiero po zaznaczeniu pola zgody i naciśnięciu ich przycisku: podsumowanie DNS z dwóch publicznych resolverów (wysyła nazwę domeny do `cloudflare-dns.com` i `dns.google`) oraz zapytanie do Internet Archive (wysyła adres do `archive.org`). Odnośniki do zapisu lub podglądu zarchiwizowanych kopii to zwykłe odnośniki, które otwierasz samodzielnie.
- Raport dla całej sprawy jako Markdown, JSON lub do druku/PDF, w języku interfejsu, z datą, SHA-256 każdego pliku, każdym ustaleniem i ograniczeniami metody.
- Interfejs w ośmiu językach, ciemny i jasny motyw, obsługa klawiatury i czytników ekranu, układ mobilny; bez śledzenia, bez kont.
- Można ją zainstalować jako aplikację i jest dostępna offline po pierwszej wizycie, gdy jest serwowana przez HTTPS (service worker przechowuje samą stronę; opisane wyżej opcjonalne kontrole sieciowe to jedyne żądania, jakie strona kiedykolwiek wysyła, a service worker nigdy ich nie dotyka). Otwarta z pobranego pliku działa tak samo, bez instalacji.

## Jak to działa

- `node scripts/build.mjs` składa jedyny `index.html` z `src/`: `src/engine.mjs` (parsery i funkcje czyste), `checks/*.js` (jedna wtyczka na kontrolę; API w `docs/check-api.md`), `data/checks/*.json` (deskryptory walidowane przez `schema.json`), `src/ui.js`, `src/app.css` i `src/i18n.mjs`; `--check` weryfikuje, czy strona odpowiada źródłom.
- Kontrola zwraca zakodowane ustalenia (`{code, level, args}`), a nie zdania: interfejs tłumaczy je na język czytelnika, więc dodanie języka lub poprawienie zdania nigdy nie dotyka parserów.
- Pliki są odczytywane w przeglądarce (File API) i nigdy nie opuszczają urządzenia. W lokalnym magazynie przeglądarki przechowywane są tylko tytuł sprawy i notatki; elementy i wyniki znikają po ponownym załadowaniu strony.
- Content-Security-Policy zezwala na żądania sieciowe tylko do hostów deklarowanych przez deskryptory (`archive.org`, `cloudflare-dns.com`, `dns.google`). Interfejs dodaje bramkę zgody, brak danych uwierzytelniających, brak referrera i limit czasu 10 s; wtyczka nie może sama wywołać `fetch`.
- `npm test` uruchamia parsery na wygenerowanych danych testowych (JPEG, PNG, WebP, MP4, WebM, magazyny C2PA), wtyczki z symulowaną siecią i canvasem, tłumaczenia we wszystkich ośmiu językach oraz kontrakt deskryptor/CSP; testy przeglądarkowe centrum (hub) sprawdzają całą stronę. Rozwój wymaga Node.js 24 lub nowszego; sama strona potrzebuje tylko przeglądarki z obsługą ES2017.
- `manifest.webmanifest`, `sw.js` i ikony są tworzone przez `node scripts/build.mjs` za pomocą wspólnego zestawu (`pwa` w `src/app.json`); `--check` weryfikuje także je, a `npm test` sprawdza, czy manifest, wersja service workera i CSP zgadzają się ze stroną.

## Czego to narzędzie nie może Ci powiedzieć

- Nie może udowodnić, że obraz lub film jest autentyczny. Może jedynie pokazać oznaki, które wspierają twierdzenie lub mu przeczą.
- Metadane (EXIF, XMP, IPTC) łatwo usunąć, skopiować lub sfałszować. Ich brak mówi niewiele; ich obecność to ślad, nie dowód. Sieci społecznościowe i komunikatory usuwają większość z nich.
- Content Credentials (C2PA) są odczytywane, nie walidowane: podpis, łańcuch certyfikatów i skrót zawartości nie są tu sprawdzane. Do tego użyj oficjalnego weryfikatora.
- Analiza poziomu błędu to wskazówka: podświetla także ostre krawędzie, nasycone obszary i obrazy zapisane wielokrotnie. Eksperci odczytują ją razem z innymi dowodami.
- Kontrola odnośnika działa wyłącznie na tekście adresu. Strona internetowa nie może podążać za przekierowaniami, odczytywać certyfikatów TLS ani otworzyć za Ciebie strony docelowej, więc nie może powiedzieć, czy witryna jest wiarygodna.
- Zapytania DNS pokazują, co dwa publiczne resolvery odpowiadają teraz. Nie podają daty rejestracji ani właściciela domeny.
- Zapytanie do Internet Archive mówi tylko, czy kopia istnieje i jaki miała status; brak kopii niczego nie dowodzi.
- Wykrywanie obrazów wygenerowanych przez AI na podstawie metadanych znajduje tylko zadeklarowane lub pozostawione ślady. Czysty plik nadal może być syntetyczny, a oznaczony plik może być prawdziwym zdjęciem edytowanym narzędziem AI.
- Interfejs istnieje w ośmiu językach; tłumaczenia powstały z pomocą maszyny i nie zostały sprawdzone przez rodzimych użytkowników języka. Teksty rumuńskie i angielskie są wzorcowe.

## Wnieś wkład w 5 minut

1. Zrób fork tego repozytorium.
2. Skopiuj `data/checks/example.json` do `data/checks/<id>.json` i edytuj go (schemat w `schema.json`), a potem uruchom `python scripts/validate.py`.
3. Napisz `checks/<id>.js` (zob. `docs/check-api.md`): moduł ES, który eksportuje `async function run(input, ctx)` i zwraca zakodowane ustalenia.
4. Dodaj teksty dla kontroli i dla każdego kodu ustalenia we wszystkich ośmiu językach w `src/i18n.mjs`.
5. Napisz testy w `test/`, uruchom `npm test` i `node scripts/build.mjs`, a następnie otwórz pull request.

## Dobre pierwsze zadania

Gotowe zadania znajdziesz w `ISSUES_GOOD_FIRST.md`.

## Licencja

Kod: MIT. Wnoszone dane: podaj ich źródło; są wydawane na tej samej licencji, chyba że plik stanowi inaczej.

## Wsparcie

Jeśli ten projekt jest pomocny, możesz [postawić mi kawę](https://buymeacoffee.com/echo.of.the.strings).

## Współtwórcy

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodaj siebie, wpisując `@all-contributors please add @you for data` w swoim pull requeście.
