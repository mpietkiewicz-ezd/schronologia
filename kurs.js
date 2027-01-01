const routes={"#start": "index.html", "#lekcja-1": "schron-a-ukrycie.html", "#lekcja-2": "jak-liczyc-miejsca-schronienia.html", "#lekcja-3": "budowa-schronu.html", "#lekcja-4": "punkt-schronienia-a-mds.html", "#lekcja-5": "naglowki-prasowe.html", "#zrodla": "zrodla.html", "#informacje": "o-kursie.html", "#dyzur-1": "dyzur-1.html", "#dyzur-2": "dyzur-2.html", "#dyzur-3": "dyzur-3.html", "#potwierdzenie": "potwierdzenie.html"},pageTitles={"index.html": "Schronologia stosowana \u2013 bezp\u0142atny kurs dla dziennikarzy", "schron-a-ukrycie.html": "Schron, ukrycie, MDS i punkt schronienia \u2013 co je r\u00f3\u017cni?", "jak-liczyc-miejsca-schronienia.html": "Jak czyta\u0107 dane o liczbie miejsc schronienia?", "budowa-schronu.html": "Budowa schronu \u2013 od projektu do gotowo\u015bci obiektu", "punkt-schronienia-a-mds.html": "Punkt schronienia a miejsce dora\u017anego schronienia (MDS)", "naglowki-prasowe.html": "Jak napisa\u0107 nag\u0142\u00f3wek o punktach schronienia?", "zrodla.html": "Schrony i punkty schronienia \u2013 przepisy i \u017ar\u00f3d\u0142a", "o-kursie.html": "O kursie i prywatno\u015bci", "dyzur-1.html": "Dy\u017cur w redakcji Kreta nr 1", "dyzur-2.html": "Dy\u017cur w redakcji Kreta nr 2", "dyzur-3.html": "Dy\u017cur w redakcji Kreta nr 3", "potwierdzenie.html": "Potwierdzenie uko\u0144czenia kursu"};
function pageKey(file=location.pathname.split('/').pop()){return Object.keys(routes).find(k=>routes[k]===file && k!=="#start")}
function logical(){return pageKey()||location.hash}

const law="https://eli.gov.pl/api/acts/DU/2024/1907/text/U/D20241907Lj.pdf";
const refs=[
 [
  "Ustawa o ochronie ludności i obronie cywilnej",
  "5 grudnia 2024 r. • Dz.U. 2024 poz. 1907 ze zmianami • rozdział 9 i art. 207",
  "https://eli.gov.pl/api/acts/DU/2024/1907/text/U/D20241907Lj.pdf#page=56"
 ],
 [
  "Nowelizacja wprowadzająca punkty schronienia",
  "17 kwietnia 2026 r. • Dz.U. 2026 poz. 646 • art. 1 pkt 11–15 i 19–22",
  "https://eli.gov.pl/api/acts/DU/2026/646/text/O/D20260646.pdf#page=2"
 ],
 [
  "Oznakowanie punktów schronienia",
  "Rozporządzenie MSWiA z 28 września 2026 r. • Dz.U. 2026 poz. 1276 • § 1–2 i załącznik",
  "https://eli.gov.pl/api/acts/DU/2026/1276/text/O/D20261276.pdf#page=2"
 ],
 [
  "Warunki techniczne dla budowli ochronnych",
  "Rozporządzenie MSWiA z 4 listopada 2025 r. • Dz.U. 2025 poz. 1548 • § 3 ust. 2",
  "https://eli.gov.pl/api/acts/DU/2025/1548/text.pdf#page=2"
 ],
 [
  "Jak sprawdzać dawne schrony i ukrycia",
  "Rozporządzenie MSWiA z 21 lutego 2025 r. • Dz.U. 2025 poz. 235",
  "https://eli.gov.pl/api/acts/DU/2025/235/text/O/D20250235.pdf"
 ],
 [
  "Komunikat MSWiA o aplikacji „Gdzie się ukryć PL”",
  "2 listopada 2026 r. • przykład pracy z historycznymi danymi",
  "https://www.gov.pl/web/mswia/aplikacje-gdzie-sie-ukryc-pl-mozesz-juz-pobrac-na-telefon"
 ],
 [
  "Punkty schronienia w praktyce",
  "Komenda Wojewódzka PSP w Lublinie • identyfikacja i oznaczenia",
  "https://www.gov.pl/web/kwpsp-lublin/punkty-schronienia"
 ],
 [
  "Zmiany w ustawie i tekst ujednolicony",
  "ELI • metryka aktu i późniejsze zmiany",
  "https://eli.gov.pl/eli/DU/2024/1907/ogl/pol"
 ],
 [
  "Od kiedy obowiązują zasady oznakowania punktów?",
  "ELI • data wejścia w życie rozporządzenia • 30 września 2026 r.",
  "https://eli.gov.pl/eli/DU/2026/1276/ogl"
 ]
];
const lessons=[
 {
  "title": "Czy to schron? Spójrz na tabliczkę",
  "sub": "Jak rozpoznać cztery różne nazwy",
  "time": 8,
  "caption": "„Mieszkam tu od sierpnia. O schronie dowiaduję się od pana.”",
  "intro": "Fotograf przysłał zbliżenie niebieskiego trójkąta na pomarańczowym tle. Proponuje podpis „Wejście do schronu”. Zobacz, co jeszcze znalazło się na zdjęciu.",
  "src": [
   0,
   1,
   2,
   3,
   4,
   6,
   8
  ],
  "body": "<div class=\"photo\"><div><div class=\"sign\" role=\"img\" aria-label=\"Niebieski trójkąt na pomarańczowym tle\"></div><div id=\"plate\" hidden>PUNKT<br>SCHRONIENIA</div></div><div><small>Ćwiczenie · rysunek poglądowy</small><h3 id=\"caption\">Co jest pod trójkątem?</h3><button class=\"outline\" type=\"button\" id=\"reveal\" aria-expanded=\"false\" aria-controls=\"plate\">Pokaż cały znak</button><p class=\"info\" id=\"cropnote\" aria-live=\"polite\">Masz tylko fragment zdjęcia. Jak podpiszesz je w gazecie?</p></div></div>\n<p>Na naszej ilustracji pod znakiem obrony cywilnej widać zieloną tabliczkę z białym napisem „PUNKT SCHRONIENIA”. Tego określenia użyj w podpisie.</p><p><b>A jeśli fotograf pokazał tylko drzwi?</b> Na drzwiach wejściowych do takiego budynku i na drzwiach do punktu przepisy przewidują naklejkę z samym trójkątem na pomarańczowym tle. Poproś o zdjęcie tabliczek na budynku. Sam trójkąt nie wystarczy do rozpoznania rodzaju miejsca.</p>\n<h2>Czym różnią się te miejsca?</h2>\n<p>„Piwnica” mówi, gdzie jesteś. „Schron” i „ukrycie” mówią też, jaką ochronę ma zapewniać to miejsce. Sprawdź, czy właściwy organ uznał piwnicę za budowlę ochronną i jaki nadał jej status.</p>\n<div class=\"terms\">\n<div><small>Budowla ochronna</small><h3>Schron</h3>Ma zamkniętą, szczelną konstrukcję. Tę szczelność przepisy nazywają hermetycznością. Schron ma też urządzenia do filtrowentylacji (wymiany i oczyszczania powietrza) albo pochłaniacze regeneracyjne. Schron może zajmować cały obiekt lub jego część.</div>\n<div><small>Budowla ochronna</small><h3>Ukrycie</h3>Ma konstrukcję niehermetyczną, czyli bez takiej szczelności jak w schronie. Jeśli w dokumencie widzisz „ukrycie U-1”, tak też napisz w artykule. Ciężkie drzwi na zdjęciu nie zmieniają nazwy.</div>\n<div><small>Skrót · MDS</small><h3>Miejsce doraźnego schronienia</h3>To obiekt przystosowany do tymczasowej ochrony ludzi. Gdy brakuje schronów i ukryć, odpowiednie władze organizują takie miejsca w czasie wojny lub po wprowadzeniu stanu nadzwyczajnego. W dokumentach możesz wcześniej trafić na <b>plan</b> utworzenia MDS.</div>\n<div><small>Skrót · PS</small><h3>Punkt schronienia</h3>Ma dać chwilową, podstawową osłonę przed groźnymi zjawiskami pogodowymi i skutkami użycia broni konwencjonalnej, zwłaszcza odłamkami. Może być w budynku lub poza nim. Punkty wskazuje miejscowy komendant powiatowy lub miejski Państwowej Straży Pożarnej (PSP).</div></div>\n<aside><b>Jak to policzyć?</b> Schrony i ukrycia to dwa rodzaje budowli ochronnych. Gdy dodasz do nich MDS, otrzymasz grupę zwaną <b>obiektami zbiorowej ochrony (OZO)</b>. Punkty schronienia liczy się osobno.</aside>\n<details><summary>Kto potwierdza, że to schron lub ukrycie?</summary><p>O uznaniu obiektu za budowlę ochronną rozstrzyga właściwy organ ochrony ludności. Zapytaj w urzędzie, kto i kiedy uznał obiekt. Poproś o wskazanie dokumentu. Może to być zarządzenie o wyznaczeniu, porozumienie lub decyzja. Ustal też, jaką część budynku obejmuje i jaką kategorię odporności jej nadano.</p><p>Dawny schron może dziś wymagać przebudowy. Przepisy pozwalają uznać dawną budowlę ochronną także wtedy, gdy dopiero po pracach będzie spełniać warunki. Dlatego osobno sprawdź stan obiektu. Zobacz art. 83, 86–88 i 207 ustawy.</p></details>\n<details><summary>Przed czym ma chronić ukrycie U-1?</summary><p>Przepisy wymieniają m.in. zagruzowanie, spadające elementy budynku i odłamki amunicji. Sam zapis U-1 nie daje podstaw, żeby obiecać ochronę przed skażeniami. Szczegóły znajdziesz w § 3 ust. 2 pkt 1 rozporządzenia z 4 listopada 2025 r. Dla dawnych budowli sprawdź też przepisy z 21 lutego 2025 r.</p></details>\n<details><summary>Których punktów dotyczył termin 31 grudnia 2026 r.?</summary><p>Chodzi o punkty, które PSP zidentyfikowała <b>przed 30 września 2026 r.</b> Właściciele lub zarządcy mieli je oznakować niezwłocznie, najpóźniej do końca 2026 r. Punkt wskazany 30 września też trzeba oznakować, ale termin z § 2 tego rozporządzenia go nie obejmuje. Zanim ocenisz opóźnienie, sprawdź datę identyfikacji i właściwy przepis.</p></details>",
  "q": [
   [
    "Na budynku jest zielona tabliczka „PUNKT SCHRONIENIA”. Jaki podpis pasuje do zdjęcia?",
    "Oznaczenie punktu schronienia",
    "Wejście do nowego schronu",
    "Miejsce doraźnego schronienia po odbiorze",
    "Na zdjęciu widzisz oznaczenie. Kiedy powstał obiekt i czy te drzwi prowadzą prosto do punktu? Tego jeszcze nie wiesz.",
    "Oznakowanie punktów · załącznik",
    2
   ],
   [
    "Dokument z 1988 r. potwierdza, że w piwnicy działał wtedy schron. Dziś PSP potwierdza w tym samym pomieszczeniu punkt schronienia. Co napiszesz?",
    "W dawnym schronie PSP wskazała punkt schronienia.",
    "Strażacy ponownie uznali schron za gotowy do użycia.",
    "W dniu montażu tabliczki obiekt stracił status schronu.",
    "Dokument mówi o przeszłości. PSP potwierdza punkt. O aktualny status dawnego schronu zapytaj w urzędzie. Sama tabliczka nie podaje daty zmiany.",
    "art. 83, 91a i 207"
   ],
   [
    "W komunikacie gmina podaje, że pod halą sportową powstało ukrycie U-1. Jak nazwiesz je w tytule?",
    "Ukrycie pod halą sportową",
    "Schron pod halą sportową",
    "Punkt schronienia pod halą sportową",
    "U-1 to kategoria odporności ukrycia. Jeśli brakuje miejsca w tytule, możesz pominąć symbol U-1 i podać go w tekście.",
    "§ 3 ust. 2 · kategorie odporności",
    3
   ]
  ]
 },
 {
  "title": "Miliony pod ziemią",
  "sub": "Ile jest punktów, a ile osób może się w nich schronić?",
  "time": 7,
  "caption": "„Wynik sprawdziłem dwa razy. Za drugim razem nawet włączyłem kalkulator.”",
  "intro": "Wydawca pyta, dla ilu osób wystarczy miejsc w schronach. Otwierasz komunikat ministerstwa. Czy znajdziesz w nim odpowiedź?",
  "src": [
   0,
   5,
   1
  ],
  "body": "<div class=\"numbers\"><small>Prawdziwy komunikat · 2 listopada 2026 r.</small><div><div><strong>ponad 88 tys.</strong>punktów schronienia</div><div><strong>24 mln</strong>osób według ministerstwa</div></div><p>Tak Ministerstwo Spraw Wewnętrznych i Administracji (MSWiA) opisało wtedy zawartość aplikacji PSP „Gdzie się ukryć PL”. <a href=\"https://www.gov.pl/web/mswia/aplikacje-gdzie-sie-ukryc-pl-mozesz-juz-pobrac-na-telefon\" target=\"_blank\" rel=\"noopener\">Sprawdź komunikat ↗</a></p></div>\n<p>Czy znasz już odpowiedź dla wydawcy? Nadal jej brakuje. Ministerstwo podało dane o <b>punktach schronienia</b>. Do artykułu o schronach potrzebujesz osobnych danych o schronach.</p>\n<aside><b>Tak możesz to napisać</b><p>„2 listopada 2026 r. MSWiA informowało, że w aplikacji PSP jest ponad 88 tys. punktów schronienia dla 24 mln osób”.</p><p>Zachowaj słowo „ponad”. Jeśli chcesz opisać dzisiejszą sytuację, poszukaj nowszych danych.</p></aside>\n<h2>Lista jest dłuższa o 15 wpisów. Ile punktów dodano?</h2>\n<p>W czerwcu było 100 wpisów, a we wrześniu 115. Może strażacy dopisali 15 punktów. A może dodali 20 i usunęli pięć. Na razie możesz napisać tylko, że lista wydłużyła się o 15 pozycji. Zanim porównasz liczby, sprawdź, czy obie listy obejmują ten sam obszar i czy sporządzono je tak samo.</p>\n<h2>Dlaczego nie dodajemy 50% i 25%?</h2>\n<p>Wyobraź sobie miasto, w którym w razie zagrożenia ma przebywać 100 osób. Władze powinny zaplanować miejsca w OZO dla co najmniej 50 osób. <b>W tej grupie</b> co najmniej 25 osób ma mieć miejsce w schronach lub ukryciach. Te 25 osób policzyliśmy już w pierwszej pięćdziesiątce.</p>\n<div class=\"calc\"><label>Ile osób ma tu przebywać?<input id=\"pop\" type=\"number\" min=\"1\" max=\"50000000\" step=\"1\" value=\"100\"></label><label>Gdzie?<select id=\"zone\"><option>W granicach miasta</option><option>Poza granicami miasta</option></select></label><output id=\"totals\" aria-live=\"polite\"></output></div>\n<p>Poza granicami miasta planuje się miejsca w OZO dla co najmniej 25% osób, w tym w schronach i ukryciach dla co najmniej 15% wszystkich osób. Zmień obszar w kalkulatorze i porównaj wyniki. Każdy wynik zaokrąglamy w górę do pełnej osoby. To wymagania dla planu. O to, ile miejsc jest dziś gotowych, zapytaj oddzielnie. Punktów schronienia tu nie doliczamy.</p>\n<details><summary>Kogo liczyć w mieście pełnym turystów?</summary><p>Przy planowaniu liczy się to, ilu ludzi może tu przebywać w razie zagrożenia. Sprawdź, czy w prognozie uwzględniono turystów i osoby dojeżdżające do pracy. Z kolei w zestawieniu z art. 114 ust. 1 ministerstwo porównuje liczbę miejsc z liczbą mieszkańców. To mogą być dwie różne liczby.</p></details>\n<details><summary>Co jest w ewidencji i co wolno z niej wywnioskować?</summary><p>Centralna Ewidencja OZO to urzędowy rejestr. Obejmuje też planowane budowle, miejsca, w których można zorganizować MDS, i punkty schronienia. Sam wpis nie dowodzi gotowości. W przypadku punktów ustawa wymienia rodzaj miejsca, lokalizację i dostępność. Jeśli ktoś podaje też pojemność, zapytaj, jak ją oszacował.</p><p>Dane zawarte w ewidencji nie stanowią informacji publicznej w rozumieniu ustawy o dostępie do informacji publicznej. Część danych o OZO ma klauzulę „zastrzeżone”. Władze mają informować mieszkańców o lokalizacjach i uwzględniać ograniczenia dostępu dla osób z niepełnosprawnościami. Te zasady dotyczą też punktów schronienia (art. 114 ust. 4). Korzystaj z oficjalnych map i publikowanych zestawień. Zobacz art. 108, 113 i 114 ustawy.</p></details>",
  "q": [
   [
    "W mieście oznakowano 90 ze 120 punktów schronienia. Co z tego wynika?",
    "Oznaczenia ma 75% punktów.",
    "Dla 75% mieszkańców jest miejsce.",
    "Na otwarcie czeka 30 schronów.",
    "90 podzielone przez 120 to 75%. To odsetek punktów z oznaczeniami. Nie wiesz, ile osób może się w nich schronić.",
    "warsztat redakcyjny • procenty"
   ],
   [
    "W razie zagrożenia w mieście ma przebywać 40 tys. osób. Jakie minimum miejsc trzeba zaplanować?",
    "20 tys. w OZO, w tym 10 tys. w schronach i ukryciach",
    "20 tys. w OZO i dodatkowo 10 tys. w samych schronach",
    "20 tys. w OZO, w tym 5 tys. w schronach i ukryciach",
    "Zacznij dwa razy od 40 tys. Połowa to 20 tys., a jedna czwarta to 10 tys. Te 10 tys. mieści się w pierwszych 20 tys.",
    "art. 90 ust. 2"
   ],
   [
    "W czerwcu na liście było 100 punktów, we wrześniu 115. Zasady liczenia i obszar się nie zmieniły. Co wiesz na pewno?",
    "Lista jest dłuższa o 15 wpisów.",
    "Dodano 15 punktów i żadnego nie usunięto.",
    "W trzy miesiące powstało 15 nowych obiektów.",
    "Można dodać 20 punktów i usunąć pięć. Na koniec też będzie ich 115. Z listy nie wynika, czy prowadzono roboty.",
    "warsztat redakcyjny • zmiany w wykazie"
   ]
  ]
 },
 {
  "title": "Wstęga na wyrost",
  "sub": "Kiedy można napisać, że obiekt jest gotowy?",
  "time": 6,
  "caption": "„Drugi etap? Druga cegła.”",
  "intro": "Burmistrz przecina wstęgę. Na pamiątkowym czeku widzisz 420 tys. zł. Otwierasz umowę i czytasz „wykonanie projektu ukrycia”. Ile kosztowała budowa? Z tej umowy się nie dowiesz.",
  "src": [
   0,
   1,
   3
  ],
  "body": "<h2>Znajdź w dokumencie właściwy czasownik</h2>\n<p>W fikcyjnej gminie ma powstać ukrycie pod biblioteką. Przeczytaj, jak zmienia się tytuł w miarę postępu prac.</p>\n<dl class=\"stages\">\n<dt>„Gmina stara się o pieniądze”</dt><dd>Złożyła wniosek. Sprawdź, czy dostała już odpowiedź. Nawet przyznana dotacja nie mówi, ile pieniędzy wydano.</dd>\n<dt>„Gmina szuka projektanta”</dt><dd>W ogłoszeniu przeczytaj, co gmina zamawia. Może chodzić o ocenę stanu piwnicy, projekt albo roboty. W formule „zaprojektuj i wybuduj” zamówienie obejmuje projekt i prace.</dd>\n<dt>„Gmina wybrała ofertę”</dt><dd>Masz wynik przetargu. Zanim napiszesz, że gmina podpisała umowę, zapytaj obie strony, czy już to zrobiły.</dd>\n<dt>„Gmina odebrała projekt”</dt><dd>Projektant dostarczył dokumentację, a gmina ją przyjęła. Z dokumentacji wynika, ile osób ma pomieścić ukrycie. Budowa może być dopiero w planach.</dd>\n<dt>„Wykonawca zakończył pierwszy etap”</dt><dd>Sprawdź protokół odbioru, czyli dokument, w którym strony opisują przyjęte prace. Jeśli dotyczy izolacji fundamentów, nadal nie wiesz, czy działa wentylacja.</dd>\n</dl>\n<h2>Kiedy można napisać „gotowe”?</h2>\n<p>Najpierw ustal, co dokładnie odebrano i czy obiekt uznano za budowlę ochronną. Potem poproś o datę i odpowiedzi na trzy pytania. Kto sprawdził stan budowli i urządzeń? Co przygotowano na przyjęcie ludzi? Kto ma udostępnić obiekt, kiedy będzie potrzebny?</p>\n<aside><b>Uważaj na słowo „dla”.</b> Zdanie „Projekt przewiduje ukrycie dla 180 osób” opisuje plan. „Ukrycie może dziś przyjąć 180 osób” wymaga potwierdzenia, że obiekt rzeczywiście jest na to przygotowany.</aside>\n<details><summary>Jak można podpisać porozumienie, zanim powstanie budynek?</summary><p>Artykuł 87 ust. 3a pozwala objąć porozumieniem również planowany obiekt. Data podpisania dokumentu i data zakończenia robót mogą więc bardzo się różnić.</p><p>Artykuł 98 mówi, co obejmuje przygotowanie udostępnionej budowli do użycia. Organ ochrony ludności robi to wspólnie z właścicielem lub zarządcą oraz wyznaczonymi podmiotami. Sprawdzają stan budowli i urządzeń oraz przygotowują miejsce na przyjęcie ludzi.</p></details>\n<details><summary>Kto odpowiada za schron lub ukrycie? Co oznacza próg 120 osób?</summary><p>Artykuły 99 i 100 dotyczą schronów i ukryć. Samo oznaczenie szkoły jako punktu schronienia nie oznacza, że trzeba dla niego wyznaczyć kierownika. W przypadku schronu lub ukrycia właściciel lub zarządca wyznacza osobę odpowiedzialną za udostępnienie budowli. Gdy budowla jest przygotowana do użycia, wyznacza jej kierownika. Jeśli nikogo nie wyznaczy, sam pełni tę funkcję.</p><p><b>120 czy 121?</b> Gdy do użycia przygotowuje się budowlę dla więcej niż 120 osób, właściwy organ zapewnia obsługę w porozumieniu z właścicielem lub zarządcą. Przy 121 osobach ten konkretny obowiązek już działa. Przy 120 nadal trzeba ustalić, kto kieruje budowlą.</p></details>\n<details><summary>Czy w prywatnym budynku ktoś ma pierwszeństwo?</summary><p>W OZO w obiekcie niepublicznym pierwszeństwo mają użytkownicy budynku. Tak stanowi art. 104. Chodzi o osoby, które korzystają z budynku, a nie wyłącznie o właścicieli lokali. Nie przenoś tej reguły automatycznie na punkt schronienia.</p></details>",
  "q": [
   [
    "Miasto dostało 420 tys. zł na projekt schronu. Wybrało ofertę i czeka na podpisanie umowy. Który tytuł pasuje?",
    "Miasto wybrało ofertę na projekt schronu",
    "Miasto podpisało umowę z projektantem",
    "Budowa schronu będzie kosztować 420 tys. zł",
    "Znamy wynik przetargu na projekt. Kwota dotacji nie mówi, ile będzie kosztować budowa.",
    "warsztat redakcyjny • zakres i etap"
   ],
   [
    "Podpisano porozumienie o planowanym ukryciu dla 200 osób. Do której rubryki wpiszesz liczbę 200?",
    "Planowane miejsca w ukryciach",
    "Dostępne dziś miejsca w ukryciach",
    "Gotowe miejsca w schronach",
    "Porozumienie można podpisać jeszcze przed budową. Sprawdź oddzielnie, ile miejsc jest już gotowych.",
    "art. 87 ust. 3a, art. 98 i 108"
   ]
  ]
 },
 {
  "title": "Punkt czy miejsce?",
  "sub": "Czym różni się punkt schronienia od miejsca doraźnego schronienia?",
  "time": 6,
  "caption": "„Dzwonię w sprawie drugiego garażu. Jak to… jest tylko jeden?”",
  "intro": "Do redakcji przychodzą dwie odpowiedzi w sprawie garażu przy Lipowej 8. Straż używa jednej nazwy, gmina drugiej. Czy ktoś się pomylił?",
  "src": [
   0,
   1,
   6
  ],
  "body": "<section class=\"lipowa\" aria-label=\"Dokumenty z Lipowej 8\"><small>Ten sam garaż · przykład fikcyjny</small>\n<p><b>Komenda powiatowa PSP</b>„W garażu przy Lipowej 8 <strong>wskazaliśmy punkt schronienia</strong>”.</p>\n<p><b>Urząd gminy</b>„W tym garażu <strong>planujemy zorganizować</strong> miejsce doraźnego schronienia”.</p></section>\n<details class=\"answer\"><summary>Czy obie odpowiedzi mogą być prawdziwe?</summary><p><b>Tak.</b> Straż mówi o tym, co już wskazała. Urząd mówi o planach. Ustawa wprost przewiduje, że straż może wskazać punkt schronienia tam, gdzie planuje się miejsce doraźnego schronienia. Zobacz <a href=\"https://eli.gov.pl/api/acts/DU/2024/1907/text/U/D20241907Lj.pdf#page=61\" target=\"_blank\" rel=\"noopener\">art. 91a ust. 1 pkt 3 ↗</a>.</p></details>\n<h2>Co oznaczają te dwie nazwy?</h2>\n<p><b>Punkt schronienia (PS)</b> ma dać ludziom podstawową osłonę na krótki czas, np. przed odłamkami lub skutkami gwałtownej wichury. Taki punkt może się znajdować w budynku albo poza nim. Wskazuje go miejscowy komendant powiatowy lub miejski Państwowej Straży Pożarnej.</p>\n<p><b>Miejsce doraźnego schronienia (MDS)</b> to obiekt przystosowany do tymczasowego ukrycia ludzi. MDS może zajmować tylko część budynku. Należy do obiektów zbiorowej ochrony (OZO). Punkty schronienia liczy się osobno.</p>\n<p>Gmina może wcześniej wybrać garaż, w którym da się zorganizować MDS. Zanim napiszesz, że miejsce jest gotowe, zapytaj, co już zrobiono.</p>\n<aside class=\"fact\"><b>Kiedy organizuje się MDS?</b><p>W czasie wojny lub po wprowadzeniu stanu nadzwyczajnego, jeśli schronów i ukryć jest za mało. Odpowiada za to wójt, burmistrz, prezydent miasta, starosta lub wojewoda. Może na przykład nakazać przystosowanie garażu. Takie zasady określa <a href=\"https://eli.gov.pl/api/acts/DU/2024/1907/text/U/D20241907Lj.pdf#page=66\" target=\"_blank\" rel=\"noopener\">art. 102 ustawy ↗</a>.</p></aside>\n<h2>Co napisać o garażu przy Lipowej?</h2>\n<blockquote class=\"report\">„Straż pożarna wskazała punkt schronienia w garażu przy Lipowej 8. Gmina planuje w tym samym garażu zorganizować miejsce doraźnego schronienia”.</blockquote>\n<p>A jeśli rozmówca mówi tylko „mamy tu miejsce, gdzie można się schronić”? To potoczne określenie. Dopytaj, czy chodzi o punkt schronienia, miejsce doraźnego schronienia czy jeszcze coś innego.</p>\n<h2>Skąd w tytule wzięło się 160 osób?</h2>\n<p>Zarządca szacuje, że w punkcie zmieści się 80 osób. Gmina planuje MDS dla 80 osób. W obu przypadkach chodzi o tę samą część garażu.</p>\n<p><b>Nie ma podstaw, żeby obiecać miejsca dla 160 osób.</b> Pierwsza liczba to szacunek dla punktu, druga dotyczy planu. Nawet przy dwóch wpisach w wykazach nadal masz jeden garaż.</p>\n<details><summary>Trzy pytania do urzędu przed publikacją</summary><ol><li>Czy oba wpisy dotyczą dokładnie tej samej części garażu?</li><li>Czy gmina wybrała lokalizację, czy już zorganizowała miejsce doraźnego schronienia? Jaki dokument to potwierdza?</li><li>Skąd pochodzi liczba 80? Czy to szacunek dla punktu, planowana pojemność MDS, czy wynik sprawdzenia obiektu?</li></ol></details>\n<details><summary>Czy punkt schronienia jest zawsze otwarty?</summary><p>Z samego oznakowania nie wynika, że można wejść o każdej porze. Po ogłoszeniu alarmu przez system powiadamiania, ostrzegania i alarmowania o zagrożeniach właściciel lub zarządca obiektu udostępnia punkt w miarę możliwości na czas zagrożenia. Sprawdź <a href=\"https://eli.gov.pl/api/acts/DU/2024/1907/text/U/D20241907Lj.pdf#page=67\" target=\"_blank\" rel=\"noopener\">art. 103a ↗</a>.</p></details>",
  "q": [
   [
    "W pierwszym zdaniu artykułu jest „punkt schronienia przy Lipowej”. Jak unikniesz powtórzenia w drugim zdaniu, zachowując sens?",
    "Napiszę „ten punkt”.",
    "Napiszę „to miejsce doraźnego schronienia”.",
    "Napiszę „to ukrycie”.",
    "Słowa „ten punkt” odsyłają do miejsca, o którym już piszesz. Pozostałe propozycje przypisują mu inny status.",
    "art. 84 i 84a"
   ],
   [
    "Wykaz PSP i plan gminy podają ten sam adres. W każdym jest mowa o 60 osobach. Które pytanie pomoże uniknąć podwójnego liczenia?",
    "Czy chodzi o te same pomieszczenia i czego dotyczy każda liczba?",
    "Czy w obu wykazach podano dokładnie ten sam adres?",
    "Czy obie liczby pochodzą z tego samego dnia?",
    "Jeden adres może obejmować kilka pomieszczeń. Zdarza się też, że obie liczby dotyczą tej samej przestrzeni. Dodatkowo oddziel plany od obecnej pojemności.",
    "art. 91a ust. 1 pkt 3"
   ]
  ]
 },
 {
  "title": "Co naprawdę podał urząd?",
  "sub": "Jak wybrać tytuł i napisać początek artykułu",
  "time": 8,
  "caption": "„W mojej wersji budowa trwała trzy sekundy. Tyle się pisze «powstało».”",
  "intro": "Redakcja dostała krótką wiadomość z urzędu. Wybierz tytuł, w którym każde słowo ma potwierdzenie w komunikacie.",
  "src": [
   0,
   2,
   3,
   5
  ],
  "body": "<section class=\"choicecard\" aria-labelledby=\"pickTitle\">\n<div class=\"wire\"><small>Komunikat urzędu · przykład fikcyjny</small><p>„Na terenie miasta zakończono oznakowanie 150 punktów schronienia”.</p></div>\n<h2 id=\"pickTitle\">Który tytuł opublikujesz?</h2>\n<div id=\"parts\" role=\"group\" aria-labelledby=\"pickTitle\"></div>\n<div id=\"verdict\" aria-live=\"polite\" tabindex=\"-1\"></div></section>\n<h2>Co właściwie policzył Kret?</h2>\n<div class=\"wire\"><small>Brzegowo · fikcyjny komunikat spółdzielni</small><p>„W naszych 21 budynkach jest 48 punktów schronienia. Oznakowaliśmy 36. Pozostałe planujemy oznakować w styczniu”.</p></div>\n<section id=\"writer\"><p>Kret napisał, że spółdzielnia oznakowała 36 budynków. Popraw jego notatkę. Policz punkty i sprawdź, co spółdzielnia zapowiada.</p>\n<div class=\"checks\"><label>Ile punktów już oznakowano?<input id=\"marked\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"Liczba\"></label><label>Ile punktów czeka na oznakowanie?<input id=\"pending\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"Liczba\"></label></div>\n<fieldset id=\"january\"><legend>Co wiadomo o styczniu?</legend></fieldset>\n<button id=\"judge\" class=\"outline\">Sprawdź notatkę</button><div id=\"corrections\" tabindex=\"-1\" aria-live=\"polite\"></div></section>\n<details id=\"workshop\"><summary>Warsztat dodatkowy · napisz własny tekst</summary>\n<p>Wyobraź sobie, że piszesz dla mieszkańców Brzegowa. Ułóż tytuł i lead, czyli pierwsze zdania artykułu. Pokaż, kto oznakował punkty i co jeszcze planuje.</p>\n<label for=\"headline\">Twój tytuł</label><input id=\"headline\" maxlength=\"125\" placeholder=\"Co się wydarzyło?\">\n<label for=\"draft\">Twój lead</label><textarea id=\"draft\" rows=\"4\" maxlength=\"680\" placeholder=\"Napisz jedno lub dwa zdania…\"></textarea>\n<p class=\"info\">Szkic służy do samodzielnego porównania. Nie wpływa na wynik.</p>\n<details id=\"compare\"><summary>Porównaj z wersją wydawcy</summary><h3>Brzegowo. Spółdzielnia oznakowała trzy czwarte punktów schronienia</h3><p>Na 48 punktów schronienia w budynkach spółdzielni 36 ma już oznaczenia. Spółdzielnia zapowiada, że pozostałe 12 oznakuje w styczniu.</p><p><b>Sprawdź swój tekst.</b> Czy wiadomo, że liczby dotyczą jednej spółdzielni? Czy 21 budynków nie zamieniło się w 21 punktów? Czy czytelnik widzi, że styczeń to zapowiedź?</p></details></details>\n<h2>A jeśli błąd już poszedł w świat?</h2>\n<p>Sprawdź, gdzie trafił błędny tytuł. Popraw artykuł, podpis pod zdjęciem, grafikę i wpisy w mediach społecznościowych. Dodaj widoczną informację o zmianie. Jeśli czytelnicy zobaczyli błąd w powiadomieniu, rozważ wysłanie korekty tą samą drogą.</p>\n<aside><b>Korekta do wiadomości o 150 punktach</b><p>„Napisaliśmy, że w mieście powstało 150 schronów. To błąd. Urząd poinformował o oznakowaniu 150 punktów schronienia. Poprawiliśmy tytuł i treść. Przepraszamy”.</p></aside>",
  "q": [
   [
    "Masz zdjęcie tabliczki z osiedla i zdjęcie drzwi schronu z innego miasta. Co wybierzesz do tekstu o oznakowaniu 36 punktów?",
    "Zdjęcie z osiedla z podpisem, gdzie je zrobiono",
    "Drzwi z innego miasta jako przykład miejscowego punktu",
    "Grafikę z 36 ikonami schronów i nazwą miasta",
    "Zdjęcie powinno pokazywać to, o czym piszesz. Jedna tabliczka ilustruje oznakowanie. Nie mówi, jak wyposażono wszystkie punkty.",
    "Oznakowanie punktów · załącznik",
    2
   ],
   [
    "Wójt mówi „schron”. Aktualny dokument dotyczący tego pomieszczenia wskazuje ukrycie U-1. Co robisz?",
    "Piszę o ukryciu i pytam wójta o różnicę.",
    "W cytacie bez zaznaczenia zmieniam „schron” na „ukrycie”.",
    "W tytule łączę obie wersje i piszę „schron U-1”.",
    "U-1 to ukrycie. Jeśli cytujesz, zachowaj słowa rozmówcy. Obok wyjaśnij, co wynika z dokumentu. Możesz też opisać wypowiedź własnymi słowami.",
    "§ 3 ust. 2 · kategorie odporności",
    3
   ]
  ]
 }
];

const desks=[
{title:'Dwa telefony, jeden tunel',desc:'Czy pod dworcem jest miejsce dla 300 osób? Masz pięć minut na sprawdzenie wiadomości.',caption:'„Tak, słucham. Przepraszam, to echo czy drugie źródło?”',brief:'Ktoś przysłał do redakcji wiadomość „Pod dworcem w Dębowie otwarto punkt schronienia i miejsce doraźnego schronienia. Razem dla 300 osób”. Za pięć minut wydanie. Co da się potwierdzić?',goal:'Ustal, gdzie straż wskazała punkt i co gmina zrobiła w sprawie MDS. Wybierz rozmówców. Czas odejmujemy tylko za wykonane telefony.',source:'Art. 91a ust. 1 pkt 3 ustawy',page:61,
docs:[
['Drukarnia, która wykonała tabliczki','„Dostarczyliśmy dwie tabliczki. Ile osób może tam wejść? Tego nie wiemy”.',2],
['Urząd gminy','„Rozważamy zorganizowanie miejsca doraźnego schronienia dla 150 osób we wschodniej części tunelu. To na razie plan. W tym tunelu nie zorganizowaliśmy jeszcze MDS”.',3],
['Komenda powiatowa PSP','„We wschodniej części tunelu pod dworcem wskazaliśmy jeden punkt schronienia. Nie podawaliśmy, ile osób może się w nim schronić”.',2]],
tasks:[
['Co opublikujesz po rozmowach?',['Pod dworcem jest punkt schronienia. Gmina rozważa tam również MDS.','Pod dworcem otwarto dwa miejsca dla 300 osób.','Punkt schronienia w tunelu pomieści 150 osób.'],0,'Zobacz, czego dotyczy liczba 150. Czy straż podała pojemność punktu?'],
['Co oznacza liczba 150?',['Tyle osób może już skorzystać z punktu.','Tyle osób gmina uwzględniła w planach dotyczących MDS.','Tyle osób skorzystało z tunelu w czasie próby.'],1,'Który rozmówca podał tę liczbę i o czym wtedy mówił?']],
out:'Dębowo. Straż wskazała punkt schronienia w tunelu pod dworcem',
lead:'Punkt znajduje się we wschodniej części tunelu. Gmina rozważa zorganizowanie w tej samej części miejsca doraźnego schronienia dla 150 osób. Nie udało nam się jeszcze potwierdzić pojemności punktu.',
note:'Wiadomość do redakcji zawierała dwie niepotwierdzone informacje. Gmina nie otworzyła MDS, a w rozmowach zabrakło podstaw do podania liczby 300.'},
{title:'Burmistrz otworzył schron?',desc:'Porównaj wypowiedź, porozumienie i protokół odbioru. Ustal, czego dotyczy podana kwota.',caption:'„Na razie przecinamy wstęgę w wersji papierowej.”',brief:'W Brzegowie przecięto wstęgę przed biblioteką. Na biurko trafiają trzy materiały dotyczące tych samych podziemi. Reporter proponuje nagłówek „Schron dla 180 osób już otwarty. Kosztował 420 tys. zł”.',goal:'Otwórz trzy materiały. Sprawdź, co miasto odebrało, jaki obiekt planuje i co oznacza liczba 180. Ułóż poprawiony tytuł z trzech fragmentów.',source:'Art. 87 ust. 3a oraz art. 98',page:57,
docs:[
['Nagranie z uroczystości · 12.12','Burmistrz mówi do mikrofonu „Dziś otwieramy nasz schron dla 180 mieszkańców. Za nami pierwszy etap”. Z nagrania nie wynika, co dokładnie zakończono.'],
['Porozumienie · 14.07','Pod biblioteką planujemy ukrycie U-1 dla 180 osób. Termin prac ustalimy, gdy będą na nie pieniądze.'],
['Protokół odbioru · 11.12','Miasto odebrało projekt przebudowy podziemi. Cena projektu to 420 000 zł brutto. Umowa nie obejmuje prac budowlanych.']],
tasks:[
['Co zrobiło miasto?',['Brzegowo ogłosiło przetarg na budowę','Brzegowo zakończyło budowę','Brzegowo odebrało projekt'],2,'Co wymieniono w protokole odbioru?'],
['Czego dotyczy informacja?',['ukrycia pod biblioteką','schronu pod biblioteką','miejsca doraźnego schronienia pod biblioteką'],0,'Sprawdź oficjalną kategorię wpisaną w porozumieniu.'],
['Jak zakończysz tytuł?',['Dostępnych jest już 180 miejsc','W planach jest 180 miejsc','Przybyło 180 miejsc w OZO'],1,'Odróżnij pojemność docelową od stanu faktycznego.']],
out:'Brzegowo odebrało projekt ukrycia pod biblioteką. W planach jest 180 miejsc',
lead:'Miasto odebrało dokumentację wartą 420 tys. zł brutto. Zgodnie z porozumieniem pod biblioteką ma powstać ukrycie U-1 dla 180 osób. Termin robót zależy od tego, kiedy znajdą się pieniądze.',
note:'Porozumienie może dotyczyć planowanego obiektu. Nie poprawiaj po cichu słów burmistrza w cytacie. Poproś o wyjaśnienie rozbieżności i podaj, czego dotyczył odbiór. Z protokołu znasz cenę projektu. Ustal oddzielnie, czy już zapłacono i ile mają kosztować prace.'},
{title:'„90 tys. schronów” do korekty',desc:'Popraw błędną wiadomość. Sprawdź archiwalne dane i przygotuj korektę dla czytelników.',caption:'„Możemy jeszcze zdążyć przed wczorajszym wydaniem?”',brief:'Ćwiczenie archiwalne. Jest 2 listopada 2026 r. Portal wysłał już powiadomienie „Polska ma 90 tys. nowych schronów”. W tekście mowa o 24 mln gwarantowanych miejsc. Przejmujesz dyżur po autorze.',goal:'Otwórz wszystkie materiały. Wybierz nazwę miejsca i zdecyduj, jak dotrzeć do czytelników. Dane dotyczą dnia publikacji komunikatu.',source:'Komunikat MSWiA z 2 listopada 2026 r.',link:refs[5][2],
docs:[
['Depesza przed publikacją · fikcyjna','„W Polsce powstało 90 tysięcy schronów, które przyjmą 24 mln ludzi”. Autor powołał się na komunikat o aplikacji mobilnej. Brak danych o zakończonych budowach.'],
['Komunikat MSWiA · 02.11.2026 · streszczenie','2 listopada 2026 r. ministerstwo podało, że w aplikacji „Gdzie się ukryć PL” ujęto ponad 88 tysięcy punktów schronienia dla 24 milionów osób. To archiwalna informacja o aplikacji.',''],
['Historia publikacji · fikcyjna','Błędny tytuł pojawił się na stronie i w powiadomieniu wysłanym do subskrybentów. Możesz wysłać kolejne powiadomienie. Grafika oczekuje w kolejce do publikacji.']],
tasks:[
['Co zrobić z opublikowaną wiadomością?',['Zmienić nagłówek i grafikę. Dopisać w tekście, że ministerstwo skorygowało dane.','Wstrzymać grafikę, poprawić tekst z jawną notą i wysłać korektę subskrybentom.','Wstrzymać grafikę i poprawić artykuł. Odłożyć notę do następnego komunikatu MSWiA.'],1,'Ustal, kto wprowadził błąd i do kogo dotarła błędna informacja.']],
out:'Korekta. W aplikacji PSP ponad 88 tys. punktów schronienia',
lead:'Błędnie napisaliśmy, że w Polsce powstało 90 tys. schronów. Według komunikatu MSWiA z 2 listopada 2026 r. aplikacja „Gdzie się ukryć PL” obejmowała ponad 88 tys. punktów schronienia dla 24 mln osób. Przepraszamy za błąd.',
note:'Zachowaj określenie „ponad”. Podane w komunikacie liczby nie pozwalają wyliczyć liczby nowo wybudowanych schronów. To redakcyjna korekta własnego błędu. W tym zadaniu proponujemy, jak dotrzeć do osób, które widziały błąd.'}
];
const caseId=i=>routes['#dyzur-'+(i+1)],deskCount=()=>state.cases.filter(c=>c.done).length;
function target(){let i=lessons.findIndex((l,k)=>!finished(k)),j=state.cases.findIndex(c=>!c.done);return i>=0?[idLesson(i),'Lekcja '+num(i)]:j>=0?[caseId(j),'Dyżur '+num(j)]:[routes['#potwierdzenie'],'Odbierz potwierdzenie']}
function deskList(){return `<section class="deskList" id="dyzury"><div class="line"><h2>Dyżur w redakcji</h2><b class="meta">${deskCount()} z 3 symulacji</b></div><div class="trio">${desks.map((d,i)=>`<a class="job" href="${caseId(i)}"><div class="line"><small class="${state.cases[i].done?'finished':''}">${state.cases[i].done?'✓ Zaliczone':'Dyżur '+num(i)}</small>${arr}</div>${art(i+5)}<h3>${d.title}</h3><p>${d.desc}</p></a>`).join('')}</div></section>`}
function dossier(i){
 const d=desks[i],c=state.cases[i],calls=i===0;
 mount(`<section class="page">${topRow()}<div class="mast"><div><span class="tag">Dyżur ${num(i)} / 03 · Symulacja</span><h1>${d.title}</h1><p class="intro">${d.brief}</p></div><figure>${art(5+i)}<figcaption>${d.caption}</figcaption></figure></div>
 <article><h2>${calls?'Do kogo dzwonisz?':'Teczka reportera'}</h2><p>${d.goal}</p><p class="info">${i===2?'Dane z komunikatu MSWiA są autentyczne. Sytuacja redakcyjna jest fikcyjna.':'Miejsca, dokumenty i wypowiedzi w tej symulacji są fikcyjne.'}</p>
 <div id="filelist"></div><div id="decisions"></div><div id="explain" tabindex="-1" aria-live="polite"></div><div class="line endrow"><a class="link" href="index.html#dyzury">${back} Wszystkie dyżury</a><button class="link" id="restart">Powtórz dyżur</button></div></article></section>`);
 $("restart").onclick=()=>{if(c.done&&!confirm('Ponowne rozpoczęcie wyczyści zaliczenie tego dyżuru do czasu kolejnego poprawnego rozwiązania. Kontynuować?'))return;state.cases[i]=emptyCase();save();dossier(i)};
 function paint(){
 const time=5-c.open.reduce((a,j)=>a+(Number(d.docs[j][2])||0),0),ready=calls?[1,2].every(j=>c.open.includes(j)):c.open.length===3;
 $("filelist").innerHTML=`<div class="line status" aria-live="polite"><b>${calls?'Pozostały czas · '+time+' min':'Otwarte materiały · '+c.open.length+'/3'}</b>${calls&&!ready?'<button id="restartCalls" class="link">Zaplanuj od nowa</button>':''}</div>`+d.docs.map(([title,body,cost],j)=>{let open=c.open.includes(j);return `<section class="paper ${open?'opened':''}"><button class="line" data-doc="${j}" ${open||cost>time||(calls&&c.open.includes(0))?'disabled':''}><b>${title}</b><span>${open?'✓':calls?cost+' min':'Otwórz'}</span></button>${open?`<p>${body}</p>${i===2&&j===1?`<a class="link" href="${d.link}" target="_blank" rel="noopener">Oryginalny komunikat ↗</a>`:''}`:''}</section>`}).join('');
 if($('restartCalls'))$('restartCalls').onclick=()=>{c.open=[];save();paint();$('filelist').querySelector('[data-doc]').focus()};
 $("filelist").querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>{let j=+b.dataset.doc;c.open.push(j);save();paint();let el=calls&&j===0?$('decisions'):$("filelist").querySelectorAll(".paper")[j];el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'nearest'})});
 if(!ready){$('decisions').innerHTML= calls&&c.open.includes(0)?'<div role="status" class="feedback bad"><b>Nie zdążysz potwierdzić obu informacji.</b> Drukarnia zna liczbę tabliczek. O punkt zapytaj straż, a o plany dotyczące tunelu zapytaj gminę.</div><button class="outline" id="replan">Spróbuj ponownie</button>':'<p class="info">Po zebraniu materiałów otworzy się zadanie wydawcy.</p>';if($('replan'))$('replan').onclick=()=>$('restartCalls').click();return}
 $('decisions').innerHTML=`<h2>${['Przed wysłaniem','Złóż nagłówek','Uzupełnij wiadomość'][i]}</h2>${i===2?`<p class="info">Wpisz wartości w tysiącach i milionach. Możesz też wkleić pełne liczby.</p><div class="fill"><label>W aplikacji ujęto ponad <input aria-label="Liczba tysięcy" inputmode="numeric" id="thousands" maxlength="16" placeholder="Liczba"> tys. </label><label><select aria-label="Rodzaj miejsca" id="category"><option value="">Wybierz kategorię</option><option>schronów</option><option>miejsc doraźnego schronienia</option><option>punktów schronienia</option><option>ukryć</option></select></label><label>dla <input aria-label="Liczba milionów osób" id="millions" inputmode="numeric" maxlength="16" placeholder="Liczba"> mln osób.</label></div>`:''}
 ${d.tasks.map(([q,opts,right],j)=>`<fieldset><legend>${q}</legend>${opts.map((a,k)=>`<label class="radio"><input type="radio" name="ans${j}" value="${k}" ${c.picks[j]===k?'checked':''}><span>${a}</span></label>`).join('')}</fieldset>`).join('')}
 ${i===1?'<div class="headline" aria-live="polite" id="composed"></div>':''}${c.done?'':'<button class="primary" id="submitCase">Sprawdź materiał '+arr+'</button>'}`;
 if(i===2){['thousands','category','millions'].forEach((id,j)=>{let el=$(id);if(j===1)el.selectedIndex=Number(c.fill[j])||0;else el.value=c.fill[j]||'';el.oninput=()=>{
 c.fill[j]=j===1?el.selectedIndex:el.value.trim();save();$('explain').innerHTML=''
 };
 if(j!==1)el.onchange=()=>{
   const raw=el.value.trim();
   if(!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)$/.test(raw))return;
   const value=raw.replace(/\s/g,'');
   const scale=j===0?1000:1000000;
   if(/^\d+$/.test(value)&&Number(value)===scale*(j===0?88:24)){
     el.value=String(Number(value)/scale);c.fill[j]=el.value;save()
   }
 }})}
 function compose(){if(i===1)$('composed').textContent=d.tasks.map((t,j)=>t[1][c.picks[j]]||'…').join(' ').replace(/ (Dostępnych|W planach|Przybyło)/,'. $1')}
 compose();$('decisions').querySelectorAll("input,select").forEach(el=>{el.disabled=c.done;if(el.type==='radio')el.onchange=()=>{c.picks[+el.name.slice(3)]=+el.value;save();compose();$('explain').innerHTML=''}});
 function grade(){
 if(i===2&&!c.done){for (const id of ['thousands','millions']){$(id).onchange()}}
 let hints=d.tasks.filter((t,j)=>c.picks[j]!==t[2]).map(t=>t[3]);
 if(i===2){if(c.fill[0]!=='88')hints.push('Sprawdź wartość po słowie „ponad” w źródle.');if(c.fill[1]!==3)hints.push('Co dokładnie liczono w aplikacji?');if(c.fill[2]!=='24')hints.push('Wróć do liczby osób w komunikacie.')}
 if(hints.length){$('explain').innerHTML=`<div class="feedback bad"><b>Wstrzymaj publikację</b><ul>${hints.map(t=>'<li>'+t+'</li>').join('')}</ul></div>`;return}
 c.done=true;save();let [url,title]=target();$('prog').innerHTML=progress();$('explain').innerHTML=`<div class="proof"><small class="finished">✓ Dyżur zaliczony · Wersja po weryfikacji</small><h3>${d.out}</h3><p>${d.lead}</p></div><p>${d.note}</p><a class="info" href="${d.link||law+'#page='+d.page}" target="_blank" rel="noopener">${d.source} ↗</a><div class="actions endrow"><a class="primary" href="${url}">${title} ${arr}</a></div>`;
 }
 if(c.done)grade();else $("submitCase").onclick=()=>{grade();if(c.done)paint();$('explain').focus({preventScroll:true});$('explain').scrollIntoView({block:'nearest'})}
 }
 paint()
}

const feedbackTips=[[["Gdzie na zdjęciu jest informacja, że obiekt dopiero powstał? Spójrz jeszcze raz na napis pod znakiem.", "Z tabliczki nie wynika, że ktoś odebrał roboty. Porównaj napis z pełną nazwą MDS."], ["Dokument z 1988 r. mówi o przeszłości. Czy strażacy potwierdzili dziś gotowość schronu?", "Montaż tabliczki to tylko oznakowanie. Nie znamy daty ewentualnej zmiany statusu."], ["Spójrz na literę U. Jaki rodzaj budowli ochronnej oznacza?", "Gmina podała rodzaj budowli i jej kategorię. Czy punkt schronienia ma kategorię U-1?"]], [["W obliczeniu 90 ze 120 liczymy punkty. Ilu mieszkańców liczy miasto? Tego tu nie podano.", "30 to liczba punktów bez oznakowania. O otwieraniu schronów nic nie wiemy."], ["Słowo „dodatkowo” liczy część miejsc drugi raz. Sprawdź też, czy przepis mówi o samych schronach.", "Jedną czwartą policz od wszystkich 40 tys. osób. Nie zaczynaj drugiego działania od 20 tys."], ["Co by było, gdyby dopisano 20 punktów i usunięto pięć? Sprawdź wynik.", "Nowy wpis może dotyczyć piwnicy, która stoi tu od lat. Czy mamy dowód na budowę?"]], [["Miasto czeka na podpisanie umowy. Który etap ma już za sobą?", "Sprawdź, za co zapłaci gmina z dotacji. Projekt i prace budowlane mają osobne ceny."], ["W porozumieniu poszukaj słowa „planowane”. Czy wiadomo już, że można wejść do środka?", "Dokument mówi o ukryciu. Dowiedz się też, czy ono już powstało."]], [["Pełna nazwa ma znaczenie. Czy urząd potwierdził, że MDS już zorganizowano?", "Ukrycie to jeden z dwóch rodzajów budowli ochronnych. Czy masz dokument, który potwierdza ten status?"], ["Adres już znasz. Pod jednym adresem mogą być dwa różne pomieszczenia.", "Data jest ważna, ale nawet tego samego dnia dwie instytucje mogą policzyć tę samą przestrzeń."]], [["Na zdjęciu są drzwi z innego miasta. Czytelnik może pomyśleć, że to wejście na jego osiedlu.", "Liczba się zgadza, ale symbol zmienia przekaz. Sprawdź, co oznakowała spółdzielnia."], ["Jeżeli zmienisz słowa rozmówcy, nie będzie to dosłowny cytat. Możesz opisać wypowiedź własnymi słowami.", "Kret lubi kompromisy, ale „schron U-1” łączy dwie różne nazwy. Co mówi dokument?"]]];
const byline=()=>`<div class="author"><div>${art(8)}</div><div><small>Autor kursu</small><h2>Marcin Pietkiewicz</h2><p>Od 2017 roku zajmuję się bezpieczeństwem i zarządzaniem kryzysowym w samorządzie. W tym samym roku założyłem serwis sportowy Mistrzowie Polski. Jako redaktor naczelny wiem, jak łatwo skrócić tytuł o jedno słowo i przy okazji zmienić sens całej wiadomości.</p><p>W tym kursie pokazuję, co sam sprawdziłbym przed publikacją. Czasem wystarczy przeczytać napis pod znakiem. Innym razem trzeba zadzwonić do trzech osób.</p><a class="link" href="https://marcin-pietkiewicz.pl/o-mnie/" target="_blank" rel="noopener">Więcej o autorze ↗</a></div></div>`;
const mistakes=[
['Na ścianie trójkąt. Podpisuję „schron”.','Zrób dwa kroki w tył, Krecie. W kadrze zmieści się też napis pod znakiem.'],
['Szefie, tytuł się nie mieści. Mogę wyciąć «ponad»?','Zostaw „ponad”. Wytnij „PILNE!”.'],
['Szefie, budowa ruszyła! Właśnie przyjechała pierwsza dostawa.','Krecie, to papier do drukarki. Gmina zamówiła projekt.'],
['W drugim akapicie zmieniłem «punkt schronienia» na «miejsce doraźnego schronienia». Żeby się nie powtarzać.','W porządku, Krecie. W trzecim akapicie będziesz Borsukiem.'],
['Poprawiłem artykuł. Kto teraz poprawi te 12 tysięcy powiadomień?','Ty, Krecie. Przygotuj krótką korektę dla tych, którzy dostali pierwszą wiadomość.'],
];
function comic(i){return `<div class="comic">${art([1,4,6,5,7][i])}<div><small>Z notatnika Kreta · ${num(i)}</small><blockquote>„${mistakes[i][0]}”</blockquote><details><summary>Co na to wydawca?</summary>${mistakes[i][1]}</details></div></div>`}
function practice(i,j,seq){
 let q=lessons[i].q[j],v=state.practice[i][j],box=$("q"+j);
 box.innerHTML=`<div class="kicker">Zadanie ${j+1} z ${lessons[i].q.length}</div><h3>${q[0]}</h3>${options(q,seq,v,v===0)}${v>=0?`<div tabindex="-1" role="status" class="feedback ${v===0?'good':'bad'}"><b>${v===0?'Trafnie.':'Do poprawki.'}</b> ${v===0?q[4]:feedbackTips[i][j][v-1]} ${v===0?'':'Wybierz inną odpowiedź.'}<div class="info">${cite(q)}</div></div>`:''}`;
 box.querySelectorAll("button").forEach(btn=>{if(v>0&&+btn.dataset.choice===v){btn.classList.add('bad');btn.disabled=true}
 btn.onclick=()=>{state.practice[i][j]=Number(btn.dataset.choice);save();practice(i,j,seq);updateEnd(i);let el=box.querySelector(".feedback");el.scrollIntoView({block:"nearest"});(state.practice[i][j]===0?el:box.querySelector("button:not(:disabled)")).focus({preventScroll:true})}})
}
function updateEnd(i){
 $("prog").innerHTML=progress();let ok=finished(i),[url,label]=target();
 let left=state.practice[i].filter(v=>v!==0).length+(i===4?Number(!state.editOK)+Number(!state.written):0);
 $('end').innerHTML=`<div class="line"><b class="${ok?'finished':'info'}">${ok?'✓ Lekcja ukończona':'Zadania do wykonania lub poprawy · '+left}</b>${ok?`<a class="primary" href="${url}">${label} ${arr}</a>`:'<button class="outline" id="missing">Wróć do zadania</button>'}</div><button class="link" style="margin-top:20px" id="repeat">Powtórz ćwiczenia</button>`;
 if(!ok)$("missing").onclick=()=>{let el=i===4&&!state.editOK?$("parts"):i===4&&!state.written?$("writer"):$("q"+state.practice[i].findIndex(x=>x!==0));el.querySelector("input:not(:disabled),button:not(:disabled)").focus();el.scrollIntoView({block:'center'})};
 $("repeat").onclick=()=>{if(ok&&!confirm("Powtórzyć ćwiczenia? Do ponownego ukończenia lekcji potwierdzenie będzie niedostępne. Zachowasz swój szkic."))return;state.practice[i].fill(-1);if(i===4){state.notes=['','',-1];state.titlePick=null;state.editOK=false;state.written=false}save();lesson(i);(i===4?$("parts"):$("q0")).scrollIntoView()}
}
function writer(){
 const h=$('headline'),l=$('draft'),out=$('corrections'),notes=state.notes;
 h.value=state.headline;l.value=state.lead;
 $('workshop').open=!!(h.value||l.value);
 h.oninput=l.oninput=()=>{state.headline=h.value;state.lead=l.value;save()};
 const choices=['W styczniu spółdzielnia na pewno zakończy prace.','Spółdzielnia planuje oznakować pozostałe punkty w styczniu.','Od stycznia wszystkie punkty będą otwarte przez całą dobę.'];
 $('january').innerHTML+=choices.map((x,j)=>'<label class="radio"><input type="radio" name="jan" value="'+j+'"><span>'+x+'</span></label>').join('');
 const fields=[$('marked'),$('pending')],radios=[...$('january').querySelectorAll('input')];
 function grade(move){
  let issues=[];
  if(notes[0]!=='36')issues.push('Ile punktów już ma oznaczenia? 21 to liczba budynków, a 48 to wszystkie punkty.');
  if(notes[1]!=='12')issues.push('Od liczby wszystkich punktów odejmij te, które już mają oznaczenia.');
  if(notes[2]!==1)issues.push(notes[2]===0?'Czy spółdzielnia gwarantuje termin, czy go planuje?':notes[2]===2?'Czy komunikat mówi cokolwiek o godzinach otwarcia?':'Wybierz zdanie o styczniu.');
  state.written=!issues.length;
  out.innerHTML=state.written?'<div class="feedback good"><b>✓ Notatka gotowa.</b> Spółdzielnia oznakowała 36 z 48 punktów, czyli 75%. Pozostałe 12 planuje oznakować w styczniu. Nadal nie wiadomo, ile osób zmieści się w tych punktach.</div>':'<div class="feedback bad"><b>Wróć do komunikatu</b><ul>'+issues.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';
  if(state.written){fields.concat(radios).forEach(el=>el.disabled=true);$('judge').hidden=true}
  if(move){save();updateEnd(4);out.focus({preventScroll:true});out.scrollIntoView({block:'nearest'})}
 }
 function change(i,v){notes[i]=v;out.replaceChildren();save()}
 fields.forEach((f,i)=>{f.value=notes[i];f.oninput=()=>change(i,f.value.trim())});
 radios.forEach((r,j)=>{r.checked=notes[2]===j;r.onchange=()=>change(2,j)});
 $('judge').onclick=()=>grade(true);if(state.written)grade(false)
}

const $=id=>document.getElementById(id),main=$("main"),key="schronologia-20270101-v25",legacy="schronologia-20270101-v24";
const icon=(d,w=21)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const arr=icon('<path d="M3 12H21M14 5L21 12L14 19"/>'),back=icon('<path d="M21 12H3M10 5L3 12L10 19"/>',18),clock=icon('<circle cx="12" cy="12" r="9"/><path d="M12 7V12L16 14"/>',18);
const art=i=>`<div class="art pic${i}" aria-hidden="true"></div>`;
const num=i=>String(i+1).padStart(2,"0"),letters="ABC",idLesson=i=>routes["#lekcja-"+(i+1)];
const emptyCase=()=>({open:[],picks:[],fill:[],done:false});
const fresh=()=>({practice:lessons.map(l=>l.q.map(()=>-1)),titlePick:null,editOK:false,cases:desks.map(emptyCase),notes:['','',-1],written:false,headline:"",lead:"",});
let state=fresh(),persistent=true,recovered=false;
function valid(x){
 const list=(a,k,p)=>Array.isArray(a)&&a.length===k&&a.every(p), between=(v,l,h)=>Number.isInteger(v)&&v>=l&&v<=h;
 const ans=v=>between(v,-1,2),distinct=a=>new Set(a).size===a.length;
 if(!x||!list(x.practice,5,(row,i)=>list(row,lessons[i].q.length,ans))||!(x.titlePick===null||between(x.titlePick,0,3))||typeof x.written!=='boolean'||typeof x.headline!=='string'||typeof x.lead!=='string')return false;
 if((!list(x.notes,3,(v,j)=>j===2?ans(v):typeof v==='string')||(x.written&&x.notes.join('|')!=='36|12|1')))return false;
 if(!list(x.cases,3,(c,i)=>{
  if(!c||!Array.isArray(c.open)||!c.open.every(j=>between(j,0,2))||!distinct(c.open)||!Array.isArray(c.fill)||!Array.isArray(c.picks)||typeof c.done!=='boolean')return false;
  if(i===0&&c.open.reduce((a,j)=>a+desks[i].docs[j][2],0)>5)return false;
  if(!c.done)return true;
  return (i===0?c.open.includes(1)&&c.open.includes(2):c.open.length===3)&&desks[i].tasks.every((t,j)=>c.picks[j]===t[2])&&(i!==2||c.fill.join('|')==='88|3|24')
 }))return false;
 return true
}
try{
 let raw=localStorage.getItem(key)??localStorage.getItem(legacy);
 if(raw!==null){
   let x=JSON.parse(raw);
   if(valid(x)){
     for(const field of Object.keys(state))state[field]=x[field];
     state.editOK=state.titlePick===1;
   }else recovered=true
 }
}catch(e){if(e instanceof SyntaxError)recovered=true;else persistent=false}
// Copy only fields unchanged in this tab since its last save.
let snapshot=JSON.stringify(state);
function mergeProgress(){
 const raw=localStorage.getItem(key);
 if(!raw||raw===snapshot)return false;
 let other;
 try{other=JSON.parse(raw)}catch{return false}
 if(!valid(other))return false;
 const prior=JSON.parse(snapshot);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 for(let i=0;i<state.practice.length;i++){
   state.practice[i].forEach((v,j)=>{if(v===prior.practice[i][j])state.practice[i][j]=other.practice[i][j]})
 }
 state.cases.forEach((c,i)=>{
   if(same(c,prior.cases[i])&&!same(c,other.cases[i]))state.cases[i]=other.cases[i]
 });
 for(const k of ['headline','lead','titlePick'])if(state[k]===prior[k])state[k]=other[k];
 state.editOK=state.titlePick===1;
 if(same(state.notes,prior.notes)&&state.written===prior.written){
   other.notes.forEach((v,j)=>state.notes[j]=v);state.written=other.written
 }
 return true
}
function save(){
 try{
  mergeProgress();
  const raw=JSON.stringify(state);
  if(localStorage.getItem(key)!==raw)localStorage.setItem(key,raw);
  snapshot=raw
 }catch{persistent=false}
}
function syncProgress(){
 if(!persistent||document.body.classList.contains('issuing'))return;
 const prev=snapshot;
 try{if(!mergeProgress())return}catch{return}
 snapshot=JSON.stringify(state);
 if(prev===snapshot)return;
 const before=JSON.parse(prev),h=logical();
 const view=x=>JSON.stringify([x.practice,x.cases.map(o=>o.done),x.editOK,x.written]);
 const lessonNo=Number(h.split('-')[1])-1;
 const scope=x=>h.startsWith('#dyzur-')?x.cases[lessonNo]:h.startsWith('#lekcja-')?[x.practice[lessonNo],lessonNo===4?[x.notes,x.written,x.headline,x.lead,x.titlePick]:null]:null;
 if(JSON.stringify(scope(before))===JSON.stringify(scope(state))){
   if(h.startsWith('#lekcja-')){updateEnd(lessonNo);return}
   if(view(before)===view(state)&&!['','#start','#program','#dyzury'].includes(h))return;
   if(h==='#potwierdzenie'&&$('name')&&completed())return
 }
 const y=scrollY,focus=document.activeElement?.id;
 const opened=[...main.querySelectorAll('details')].map(e=>e.open);
 render();
 main.querySelectorAll('details').forEach((e,i)=>{if(opened[i])e.open=true});
 if(focus&&$(focus))$(focus).focus({preventScroll:true});
 window.scrollTo(0,y)
}
window.addEventListener('storage',e=>{if(e.key===key)syncProgress()});
window.addEventListener('focus',syncProgress);
window.addEventListener('pageshow',syncProgress);
save();function order(){let a=[0,1,2];for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function finished(i){return state.practice[i].every(x=>x===0)&&(i!==4||(state.editOK&&state.written))}
const count=()=>lessons.filter((l,i)=>finished(i)).length;
const progress=()=>`<div class="meta"><span class="steps" aria-hidden="true">${lessons.map((l,i)=>`<i class="${finished(i)?'done':''}"></i>`).join("")}</span>${count()} z 5 lekcji</div>`;
function sources(ids=refs.map((_,i)=>i)){return '<div class="bibli">'+ids.map(i=>`<a target="_blank" rel="noopener noreferrer" href="${refs[i][2]}">${refs[i][0]} ↗<span class="info">${refs[i][1]}</span></a>`).join("")+'</div>'}
function go(hash){location.href=routes[hash]}
function mount(html){if($("glossary").open)$("glossary").close();main.innerHTML=(persistent&& !recovered?"":'<p class="notice" role="status">'+(!persistent?"Ta przeglądarka nie zapisuje postępu. Po odświeżeniu możesz stracić odpowiedzi.":"Nie udało się odczytać poprzedniego zapisu. Kurs rozpoczął się od nowa.")+'</p>')+html;let g=main.querySelector(".gloss");if(g)g.onclick=()=>$("glossary").showModal();window.scrollTo(0,0);main.focus({preventScroll:true})}
function home(){
let [next,label]=target(),started=state.headline||state.lead||state.titlePick!==null||state.practice.flat().some(a=>a>=0)||state.cases.some(c=>c.open.length);
mount(`<section class="hero"><div><span class="tag">Bezpłatny kurs dla dziennikarzy</span><h1>Schronologia<br><em>stosowana<svg viewBox="0 0 400 15" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M2 12Q158 -7 394 6L399 10Q188 5 5 15Z"/></svg></em></h1>
<div class="sub">Czyli jak nie zrobić schronu z każdej piwnicy.</div>
<p>Czy tabliczka na szkole wystarczy, żeby napisać o nowym schronie? Dołącz do redakcji Kreta. Sprawdź zdjęcie, wybierz rozmówców i popraw tytuł, zanim przeczyta go całe miasto.</p>
<div class="actions"><a id="startcourse" class="primary" href="${next}">${next===routes["#potwierdzenie"]?label:started?"Kontynuuj kurs":"Rozpocznij kurs"} ${arr}</a><span class="meta">${clock} ok. 45 min <span>·</span> Bez logowania</span></div></div>
<figure><img alt="Kret reporter w piwnicy przeprowadza wywiad ze słoikiem ogórków w kasku budowlanym." src="wywiad.webp"><figcaption>– Od kiedy jest pan schronem?<br>– Od wczoraj. Tak napisali.</figcaption></figure></section>
<section id="program" tabindex="-1"><div class="line"><h2>Program kursu</h2>${progress()}</div><div class="grid">${lessons.map((l,i)=>`<a href="${idLesson(i)}" class="tile"><div class="line"><span class="kicker ${finished(i)?'finished':''}">${finished(i)?'✓ Ukończono':'Lekcja '+num(i)}</span>${arr}</div>${art(i)}<h3>${l.title}</h3><p>${l.sub}</p><div class="info">${clock} ${l.time} min</div></a>`).join("")}</div>
${deskList()}
${completed()?'<div class="courseDone"><b>✓ Kurs ukończony</b><a class="primary" href="potwierdzenie.html">Odbierz potwierdzenie '+arr+'</a></div>':'<p class="info" style="margin-top:20px">Po pięciu lekcjach i trzech dyżurach możesz pobrać imienne potwierdzenie ukończenia kursu.</p>'}
${byline()}</section>`);
if(location.hash==="#dyzury"){$("dyzury").scrollIntoView()}else if(location.hash==="#program"){$("program").focus();$("program").scrollIntoView()}
}
const topRow=()=>`<div class="line"><a href="index.html#program" class="link">${back} Program kursu</a><button class="gloss" type="button" aria-haspopup="dialog">Słowniczek</button><div id="prog">${progress()}</div></div>`;
function cite(q){let idx=q[6]||0;if(q[5].startsWith("warsztat"))return q[5];let article=Number((q[5].match(/art\. (\d+)/)||[])[1]);let page=article===207?125:article>=113?72:article>=108?69:article>=103?67:article>=98?66:article>=91?61:article>=90?59:article>=88?58:article>=84?57:56;return `<a href="${idx===0?law+'#page='+page:idx===2&&q[5].includes('termin')?refs[2][2].split('#')[0]:refs[idx][2]}" rel="noopener noreferrer" target="_blank">${q[5]} ↗</a>`}
function options(q,seq,v,locked=false){return seq.map((a,j)=>`<button type="button" class="opt ${locked?(a===0?'good':v===a?'bad':''):v===a?'chosen':''}" data-choice="${a}" aria-pressed="${a===v}" ${locked?'disabled':''}><span>${locked&&a===0?'✓':locked&&a===v?'×':letters[j]}</span>${q[a+1]}</button>`).join("")}
function calc(){let p=$('pop').valueAsNumber,city=$("zone").selectedIndex===0,show=x=>Math.ceil(p*x/100).toLocaleString('pl-PL');$("totals").innerHTML=Number.isInteger(p)&&p>=1&&p<=50000000?`<b>Minimalna liczba miejsc w OZO — ${show(city?50:25)} (${city?50:25}%).</b><div>W tym w schronach i ukryciach co najmniej <b>${show(city?25:15)}</b> (${city?25:15}%).</div><span>Oba procenty liczymy od liczby osób podanej powyżej.</span>`:"Podaj liczbę całkowitą od 1 do 50 000 000."}
function editor(){
 const choices=[
 ['W mieście powstało 150 nowych schronów','Wiadomość dotyczy oznakowania. Nie ma w niej informacji o budowie ani o schronach.'],
 ['W mieście oznakowano 150 punktów schronienia','Urząd potwierdził oznakowanie 150 punktów schronienia. Słowa „w mieście” mówią, gdzie wykonano prace. Kto je wykonał? Tego urząd nie podał.'],
 ['Miasto oznakowało 150 punktów schronienia','„Miasto oznakowało” przypisuje prace miastu. Wiemy tylko, gdzie je wykonano. Urząd przekazał informację, ale nie wskazał wykonawcy.'],
 ['W mieście oznakowano 150 schronów','Liczba się zgadza, ale w komunikacie mowa o punktach schronienia. Skąd wiadomo, że to schrony?']
 ];
 const draw=()=>{
   $('parts').innerHTML=choices.map(([text],j)=>`<button type="button" class="opt ${state.titlePick===j?(j===1?'good':'bad'):''}" aria-pressed="${state.titlePick===j}" ${state.editOK?"disabled":""} data-title="${j}"><span>${state.titlePick===j?(j===1?'✓':'×'):'ABCD'[j]}</span>${text}</button>`).join('');
   const j=state.titlePick;
   $('verdict').innerHTML=choices[j]?`<div class="feedback ${j===1?'good':'bad'}"><b>${j===1?'Ten tytuł można opublikować.':'Sprawdź jeszcze raz.'}</b> ${choices[j][1]}${j===1?'':' Spróbuj ponownie.'}</div>`:'';
   $('parts').querySelectorAll('button').forEach((btn,k)=>btn.onclick=()=>{state.titlePick=k;state.editOK=k===1;save();draw();updateEnd(4);(state.editOK?$('verdict'):$('parts').children[k]).focus({preventScroll:true});$('verdict').scrollIntoView({block:'nearest'})});
 };
 draw();writer()
}
function lesson(i){let l=lessons[i];mount(`<section class="page ${i>=3?"compact":""}">${topRow()}<div class="mast"><div><span class="tag">Lekcja ${num(i)} / 05 · ${l.time} min</span><h1>${l.title}</h1><p class="intro">${l.intro}</p></div><figure>${art(i)}<figcaption>${l.caption}</figcaption></figure></div>
<article>${l.body}${comic(i)}<details><summary>Źródła do lekcji (${l.src.length})</summary>${sources(l.src)}</details></article>
<section class="questions"><h2>Sprawdź się</h2><p class="info">Wybierz po jednej odpowiedzi. Po błędzie przeczytaj wskazówkę i spróbuj ponownie.</p>${l.q.map((_,j)=>`<div class="quiz" id="q${j}"></div>`).join("")}<div id="end" class="endrow"></div></section></section>`);
if(i===0)$("reveal").onclick=()=>{let on=$("plate").hidden;$("plate").hidden=!on;$("reveal").setAttribute("aria-expanded",String(on));$("reveal").innerText=on?"Zasłoń napis":"Pokaż cały znak";$("caption").innerText=on?"Punkt schronienia":"Co jest pod trójkątem?";$("cropnote").innerText=on?"Podpis do zdjęcia — „Oznaczenie punktu schronienia na budynku”. O schronie nie mamy informacji.":"Masz tylko fragment zdjęcia. Jak podpiszesz je w gazecie?"};
if(i===1){$("zone").onchange=calc;$("pop").oninput=calc;calc()}
if(i===4)editor();l.q.forEach((q,j)=>practice(i,j,order()));updateEnd(i)}
function completed(){return count()===lessons.length&&deskCount()===desks.length}
function certificate(){
 if(!completed()){let [url,title]=target();return mount(`<section class="page">${topRow()}<h1>Ukończ kurs</h1><p class="intro">Po pięciu lekcjach i trzech dyżurach możesz odebrać potwierdzenie.</p><a class="primary endrow" href="${url}">${title} ${arr}</a></section>`)}
 mount(`<section class="page">${topRow()}<div class="mast"><div><span class="tag">Kurs ukończony</span><h1>Numer gotowy do druku!</h1><p class="intro">Za Tobą pięć lekcji i trzy dyżury w redakcji Kreta.</p></div><figure>${art(8)}<figcaption>„Szefie, sprawdziłem nawet podpis pod własnym zdjęciem.”</figcaption></figure></div>
 <form class="certform" id="form"><h2>Imienne potwierdzenie</h2><label for="name">Imię i nazwisko</label><input id="name" autocomplete="off" placeholder="Wpisz do wydruku" required maxlength="75" pattern=".*\\S.*"><button class="primary">Drukuj lub zapisz jako PDF</button><p class="info">W oknie wydruku wybierz „Zapisz jako PDF”, format A4 w poziomie, bez nagłówków i stopek. Kurs nie zapisuje imienia i nazwiska.</p></form>
 <div class="actions endrow"><a class="outline" href="index.html#program">Wróć do programu</a><button type="button" class="link" id="takeSheet">Pobierz ściągę PDF</button></div></section>`);
 $('takeSheet').onclick=()=>$('pdf').click();
 $('form').onsubmit=e=>{e.preventDefault();let name=$('name').value.trim();if(!name)return;
$("cert").innerHTML=`<div class="kicker">Marcin Pietkiewicz · Kurs dla dziennikarzy</div><h1>Potwierdzenie ukończenia kursu</h1><strong id="who"></strong><p>Osoba wskazana powyżej ukończyła pięć lekcji i trzy symulacje redakcyjne kursu</p><h2>Schronologia stosowana</h2><p>Terminologia ochrony ludności, interpretacja danych, etapy inwestycji,<br>weryfikacja źródeł i redagowanie materiałów prasowych.</p><p><b>Data wystawienia — <span id="when"></span></b></p><div class="info">Autor kursu — Marcin Pietkiewicz · marcin-pietkiewicz.pl<br>Dokument generowany samodzielnie w przeglądarce, bez weryfikacji tożsamości.<br>Kurs autorski bez akredytacji. Dokument nie nadaje uprawnień zawodowych.</div>`;$("who").textContent=name;if(name.length>42)$("who").classList.add("long");$("when").textContent=new Date().toLocaleDateString('pl-PL',{timeZone:'Europe/Warsaw'});document.body.classList.add('issuing');window.print()}}
function clearPrint(){document.body.classList.remove('issuing');$('cert').replaceChildren()}
window.addEventListener('afterprint',clearPrint);
function render(){clearPrint();let hash=logical();let match=hash.match(/^#lekcja-([1-5])$/);if(match)return lesson(Number(match[1])-1);
let job=hash.match(/^#dyzur-([1-3])$/);if(job)return dossier(+job[1]-1);if(hash==="#potwierdzenie")return certificate();if(hash==="#test"){return location.replace(completed()?routes["#potwierdzenie"]:"index.html#program")}
if(hash==="#zrodla")return mount(`<section class="page">${topRow()}<h1>Źródła i przepisy</h1><p style="margin:20px 0">Aktualizacja materiałów 1 stycznia 2027 r. Przed publikacją artykułu sprawdź późniejsze zmiany w <a target="_blank" rel="noopener" href="https://eli.gov.pl/eli/DU/2024/1907/ogl/pol">metryce ustawy w ELI</a>. Linki zewnętrzne wymagają połączenia z internetem.</p>${sources()}</section>`);
if(hash==="#informacje")return mount(`<section class="page">${topRow()}<h1>O kursie</h1><article><h2>Autor i zakres</h2><p>Marcin Pietkiewicz · <a href="https://marcin-pietkiewicz.pl/">marcin-pietkiewicz.pl</a>. Niezależny projekt edukacyjny dla redakcji. Wszystkie historie, rozmowy i dane lokalne w ćwiczeniach są fikcyjne. Komunikat MSWiA z 2 listopada 2026 r. jest autentyczny. Rysunki kreta powstały z pomocą AI.</p><p>To materiał o weryfikacji informacji. Podczas realnego zagrożenia korzystaj z bieżących komunikatów służb. Przykłady nie stanowią instrukcji wyboru miejsca schronienia ani oceny technicznej obiektu.</p><h2>Jak ukończyć kurs?</h2><p>Rozwiąż ćwiczenia w pięciu lekcjach i ukończ trzy dyżury w redakcji. Możesz wtedy wydrukować imienne potwierdzenie lub zapisać je jako PDF. Pisanie własnego tekstu w lekcji piątej jest dobrowolne.</p><h2>Co się zapisuje?</h2><p>Jeśli przeglądarka na to pozwala, kurs zapisuje w niej postęp, odpowiedzi i szkic artykułu. Na wspólnym komputerze po zakończeniu pracy użyj przycisku „Wyczyść postęp”. W ćwiczeniach korzystaj tylko z fikcyjnych danych. Imię i nazwisko służą wyłącznie do przygotowania wydruku. Kurs nie wysyła ich do autora i nie używa narzędzi analitycznych. Dostawca hostingu może rejestrować żądania strony.</p><p><a href="zrodla.html">Zobacz podstawy prawne i materiały PSP</a></p></article></section>`);
home()}
$("reset").onclick=()=>{if(confirm("Usunąć postęp, odpowiedzi i szkic tego kursu z tej przeglądarki?")){state=fresh();snapshot=JSON.stringify(state);try{localStorage.setItem(key,snapshot);recovered=false}catch{persistent=false}go("#start")}};
function navigate(){
 if(routes[location.hash] && location.hash!=="#start" && logical()===location.hash && !pageKey())return location.replace(routes[location.hash]);
 render()
}
window.addEventListener("hashchange",navigate);
if(!persistent || location.protocol==="file:"){
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(e.defaultPrevented||!a||a.target||a.hasAttribute('download')||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return;
  const [file,fragment]=a.getAttribute('href').split('#');
  const route=file==="index.html"||pageKey(file);
  if(!route)return;
  e.preventDefault();
  history.pushState(null,'',a.href);
  document.title=pageTitles[file];render()
 });
 window.addEventListener("popstate",()=>{document.title=pageTitles[location.pathname.split('/').pop()||'index.html'];render()});
}
navigate();

