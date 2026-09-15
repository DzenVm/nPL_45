export const hero = {
  eyebrow: "Strategia przeglądarkowa · jeden gracz, jeden region",
  title: "Prowadzisz jeden region. Świat wokół niego liczy dni, nawet gdy Ty ich nie liczysz.",
  lead:
    "Otwierasz kartę, patrzysz na magazyny, szlaki i granice wpływów — i podejmujesz decyzję, która zostaje na kolejne dni gry. Bez instalacji, bez drugiego gracza po drugiej stronie, bez presji rywalizacji w czasie rzeczywistym.",
  primaryCta: "Zobacz, jak zbudowana jest rozgrywka",
  secondaryCta: "Przeczytaj o pierwszych krokach",
};

export const introParagraphs = [
  "Ta rozgrywka nie próbuje naśladować karcianek z odliczaniem sekund ani wyścigu o miejsce w rankingu. Zamiast tego stawia jednego gracza naprzeciwko układanki złożonej z zasobów, odległości, magazynów i decyzji, które nie da się cofnąć jednym kliknięciem. Region, którym zarządzasz, ma swoją geografię — rzeki ograniczają transport, wzgórza spowalniają budowę, a granica z sąsiednią frakcją wymaga stałej uwagi.",
  "Sesja w przeglądarce trwa zwykle od dziesięciu do dwudziestu minut, ale świat gry liczy czas dalej także wtedy, gdy zamkniesz kartę. To oznacza, że warto wracać z konkretnym planem — sprawdzić, czy magazyn zboża wytrzyma do następnych żniw, czy droga handlowa na wschodzie nie została odcięta, czy opłaca się przesunąć rzemieślników z warsztatu do kuźni.",
  "Nie ma tu drugiego gracza, z którym rywalizujesz o to samo pole na mapie. Jest za to układ warunków — urodzaj, zapotrzebowanie sąsiadów, koszt utrzymania dróg — który zmienia się z dnia na dzień i wymaga, żebyś regularnie korygował kurs, zamiast raz ustawić strategię i o niej zapomnieć.",
];

export const worldPillars = [
  {
    title: "Mapa regionu i szlaki",
    body: "Teren dzieli się na poletka o różnym przeznaczeniu — pola uprawne, lasy, złoża, osady. Każdy szlak handlowy ma przepustowość i koszt utrzymania, więc rozbudowa sieci dróg to osobna decyzja gospodarcza, a nie automatyczny dodatek do miasta.",
  },
  {
    title: "Magazyny i bilans zasobów",
    body: "Drewno, kamień, zboże, żelazo i monety mają osobne magazyny z własną pojemnością. Przepełniony spichlerz przed żniwami marnuje nadwyżkę tak samo, jak pusty magazyn żelaza zatrzymuje budowę — bilans trzeba pilnować z wyprzedzeniem, nie po fakcie.",
  },
  {
    title: "Rzemiosło i specjalizacja osad",
    body: "Każda osada może rozwinąć jedną lub dwie gałęzie rzemiosła — tkactwo, kowalstwo, garncarstwo. Zbyt szeroka specjalizacja całego regionu w jednym kierunku zwykle kończy się niedoborem gdzie indziej, więc układ osad wymaga przemyślenia od pierwszych dni.",
  },
  {
    title: "Sąsiednie frakcje i wpływy",
    body: "Trzy sąsiadujące frakcje reagują na Twoje decyzje gospodarcze — otwarcie szlaku handlowego zmienia ich zapotrzebowanie, a zamknięcie granicy podnosi napięcie na kolejne dni. Nie da się z nimi walczyć bezpośrednio, ale da się zbudować przewagę, na którą będą musiały odpowiedzieć.",
  },
];

export const rhythmSteps = [
  {
    phase: "Dni 1–7",
    label: "Rozpoznanie terenu",
    body: "Pierwsze dni to układanie osad wokół dostępnych zasobów i pierwszego szlaku handlowego. Decyzje z tego etapu — gdzie postawić pierwszy warsztat, którą drogę utrzymać — kładą się cieniem na cały sezon.",
  },
  {
    phase: "Dni 8–21",
    label: "Budowa bilansu",
    body: "Region zaczyna generować nadwyżki, które trzeba albo magazynować, albo eksportować. To etap, na którym najczęściej widać różnicę między regionem prowadzonym z planem a takim, który rośnie przypadkowo.",
  },
  {
    phase: "Dni 22–42",
    label: "Rozstrzygnięcia z sąsiadami",
    body: "Frakcje wokół regionu reagują na skumulowaną przewagę gospodarczą — proponują wymianę, ograniczają dostęp do szlaku albo podnoszą ceny. Odpowiedź na te sygnały decyduje o tym, czy kolejny sezon zacznie się z zapasem, czy z długiem.",
  },
  {
    phase: "Od dnia 43",
    label: "Utrzymanie przewagi",
    body: "Region wchodzi w fazę, w której koszty utrzymania rosną razem z jego wielkością. Utrzymanie tempa rozwoju wymaga już nie budowy nowych osad, a przebudowy istniejących pod zmienione potrzeby.",
  },
];

export const decisionPoints = [
  {
    title: "Eksport nadwyżek czy rezerwa na gorszy sezon",
    body: "Sprzedaż nadwyżki zboża od razu poprawia bilans monet, ale zostawia magazyn pusty na wypadek słabszych żniw. Decyzja, ile zostawić w rezerwie, wraca co sezon i rzadko ma jedną słuszną odpowiedź.",
  },
  {
    title: "Nowa osada czy rozbudowa istniejącej",
    body: "Założenie nowej osady otwiera dostęp do nieużywanych dotąd złóż, ale wymaga nowego odcinka drogi i osobnej ochrony budżetu przez pierwsze dni. Rozbudowa istniejącej osady jest tańsza, ale prędzej czy później trafia w sufit dostępnego terenu.",
  },
  {
    title: "Otwarty szlak czy zamknięta granica",
    body: "Otwarcie szlaku handlowego z sąsiednią frakcją zwiększa obrót, ale też uzależnia Twój bilans od jej sytuacji gospodarczej. Zamknięcie granicy chroni przed tą zależnością, kosztem dostępu do surowców, których w regionie po prostu nie ma.",
  },
];

export const startSteps = [
  {
    title: "Zapoznaj się z mapą startową",
    body: "Zanim podejmiesz pierwszą decyzję, warto rozpoznać rozmieszczenie zasobów i odległości między poletkami — to na tej podstawie planuje się pierwsze osady.",
  },
  {
    title: "Ustaw pierwszy bilans zasobów",
    body: "Wybierz, które surowce mają priorytet w pierwszym tygodniu. Zbyt równomierny rozdział sił zwykle spowalnia rozwój bardziej niż wybór jednego kierunku.",
  },
  {
    title: "Zaplanuj pierwszy szlak handlowy",
    body: "Nawet jedna droga do sąsiedniej frakcji potrafi odmienić tempo wczesnej gry — ale ma koszt utrzymania, który trzeba wliczyć w budżet od pierwszego dnia.",
  },
  {
    title: "Wracaj z konkretnym pytaniem",
    body: "Sesje działają najlepiej, gdy wracasz do gry z jednym pytaniem do rozstrzygnięcia — czy starczy zboża, czy podnieść produkcję żelaza, czy odpowiedzieć na sygnał od sąsiada — a nie z ogólnym przeglądem ekranu.",
  },
];

export const closing = {
  title: "Region czeka na decyzję, nie na kolejnego gracza",
  body: "Cała rozgrywka toczy się w przeglądarce i nie wymaga rywalizowania z nikim w czasie rzeczywistym. To, jak szybko rozwinie się Twój region, zależy wyłącznie od jakości decyzji, które zostawiasz między jedną sesją a drugą.",
};
