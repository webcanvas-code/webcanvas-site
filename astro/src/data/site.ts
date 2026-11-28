// Wspólne dane firmy i treści używane na wielu podstronach.

export const company = {
  name: 'WebCanvas',
  person: 'Adam Kubiak',
  url: 'https://web-canvas.pl',
  email: 'kontakt@web-canvas.pl',
  phone: '+48 739 043 596',
  phoneHref: 'tel:+48739043596',
  street: 'Biele 126',
  postalCode: '62-610',
  city: 'Sompolno',
  hours: 'pn–pt 9:00–17:00',
  // Profil Firmy w Google (kgmid z linku udostępniania)
  googleReviews: 'https://www.google.com/maps?kgmid=/g/11hzn4j607',
  mapsUrl: 'https://www.google.com/maps?kgmid=/g/11hzn4j607',
  mapsEmbed: 'https://www.google.com/maps?q=WebCanvas,+Biele+126,+62-610+Sompolno&z=12&output=embed',
  rating: '5,0',
  reviewCount: 7,
  socials: {
    facebook: 'https://www.facebook.com/webcanvaspl',
    instagram: 'https://www.instagram.com/_webcanvas/',
  },
};

// Cennik stron i sklepów: jedno źródło dla strony głównej, podstron miast,
// „Tworzenie stron” i kreatora wyceny. Kwoty netto.
export const webPlans = [
  {
    name: 'Landing page',
    note: 'Pakiet Pro',
    who: 'Dla firmy z jedną usługą albo na start w internecie.',
    amount: 'od 1 500 zł',
    unit: 'netto',
    time: 'Gotowe w 5–10 dni roboczych',
    items: [
      'Jedna przewijana strona z całą ofertą',
      'Dobrze wygląda na telefonie',
      'Formularz kontaktowy i klikalny telefon',
      'Podstawowe SEO, żeby Google znalazł stronę',
      'Domena i hosting ustawione za Ciebie',
    ],
    cta: 'Wyceń landing page',
    featured: false,
  },
  {
    name: 'Strona firmowa',
    note: 'Pakiet Unique',
    who: 'Dla firmy z kilkoma usługami, która chce sama zmieniać treści.',
    amount: 'od 2 500 zł',
    unit: 'netto',
    time: 'Gotowe w 10–15 dni roboczych',
    items: [
      'Kilka podstron: oferta, realizacje, kontakt',
      'Projekt graficzny pod Twoją firmę',
      'Panel do samodzielnej edycji (WordPress)',
      'SEO lokalne i wizytówka Google',
      'Szkolenie z obsługi panelu',
    ],
    cta: 'Wyceń stronę firmową',
    featured: true,
  },
  {
    name: 'Sklep internetowy',
    note: 'WooCommerce',
    who: 'Dla firmy, która chce sprzedawać produkty online.',
    amount: 'od 5 000 zł',
    unit: 'netto',
    time: 'Gotowy w 2–6 tygodni',
    items: [
      'Koszyk i płatności online (BLIK, przelewy, karty)',
      'Wysyłki: kurier, paczkomaty, odbiór osobisty',
      'Panel do produktów i zamówień',
      'Projekt graficzny i wersja na telefony',
      'Szkolenie z obsługi sklepu',
    ],
    cta: 'Wyceń sklep',
    featured: false,
  },
];

export const hourlyRate = {
  label: 'Poprawki i rozwój istniejących stron',
  amount: '200 zł / h netto',
};

export const pricingNote = 'Ceny netto, doliczam 23% VAT. Dokładną kwotę podaję po krótkiej rozmowie, w ciągu 24 godzin.';

export const serviceLinks = [
  { label: 'Strony internetowe', href: '/tworzenie-stron-internetowych.html' },
  { label: 'Sklepy internetowe', href: '/tworzenie-sklepow-internetowych.html' },
  { label: 'Pozycjonowanie stron', href: '/pozycjonowanie-stron.html' },
  { label: 'Pozycjonowanie lokalne', href: '/pozycjonowanie-lokalne.html' },
  { label: 'Kampanie Google Ads', href: '/kampanie-google-ads.html' },
  { label: 'Kampanie Meta Ads', href: '/kampanie-meta-ads.html' },
  { label: 'Dla biur rachunkowych', href: '/program-partnerski.html' },
];

// Panel „Usługi” w nagłówku: grupy z ikoną i krótkim opisem.
export const serviceGroups = [
  {
    label: 'Strony i sklepy',
    items: [
      { label: 'Strony internetowe', text: 'Strony firmowe i landing page', icon: 'browser', href: '/tworzenie-stron-internetowych.html' },
      { label: 'Sklepy internetowe', text: 'WooCommerce z płatnościami online', icon: 'cart', href: '/tworzenie-sklepow-internetowych.html' },
    ],
  },
  {
    label: 'Widoczność w Google',
    items: [
      { label: 'Pozycjonowanie lokalne', text: 'Wizytówka Google i Mapy', icon: 'pin', href: '/pozycjonowanie-lokalne.html' },
      { label: 'Pozycjonowanie stron', text: 'Ruch z Google w całej Polsce', icon: 'search', href: '/pozycjonowanie-stron.html' },
    ],
  },
  {
    label: 'Reklamy',
    items: [
      { label: 'Kampanie Google Ads', text: 'Wyszukiwarka, Performance Max', icon: 'target', href: '/kampanie-google-ads.html' },
      { label: 'Kampanie Meta Ads', text: 'Facebook i Instagram', icon: 'megaphone', href: '/kampanie-meta-ads.html' },
    ],
  },
];

export const mainNav = [
  { label: 'Usługi', href: '/#uslugi', children: serviceLinks },
  { label: 'Realizacje', href: '/realizacje.html' },
  { label: 'Cennik', href: '/#cennik' },
  { label: 'Blog', href: '/blog.html' },
  { label: 'Kontakt', href: '/#kontakt' },
];

export const cityLinks = [
  { label: 'Strony internetowe Konin', href: '/strony-internetowe-konin.html' },
  { label: 'Strony internetowe Turek', href: '/strony-internetowe-turek.html' },
  { label: 'Strony internetowe Koło', href: '/strony-internetowe-kolo.html' },
  { label: 'Strony internetowe Słupca', href: '/strony-internetowe-slupca.html' },
  { label: 'Strony internetowe Poznań', href: '/strony-internetowe-poznan.html' },
  { label: 'Strony internetowe Ślesin', href: '/strony-internetowe-slesin.html' },
  { label: 'Strony internetowe Sompolno', href: '/strony-internetowe-sompolno.html' },
  { label: 'Pozycjonowanie stron Konin', href: '/pozycjonowanie-stron-konin.html' },
];

export const reviews = [
  {
    name: 'Sławomir Szczotka',
    url: 'https://share.google/x3XVwoZe6f487MlOt',
    text: 'Współpracuję z Panem Adamem WebCanvas od kilku lat w sprawie strony internetowej dla mojej firmy. Za każdym razem mogłem liczyć na fachową pomoc, pełen profesjonalizm, bardzo sprawne działanie i super podejście do klienta. Zdecydowanie polecam :)',
  },
  {
    name: 'Maciej Nath',
    url: 'https://share.google/uBa42OihKp2nw3M5d',
    text: 'Zamówiliśmy dwie strony internetowe i jesteśmy bardzo zadowoleni ze współpracy. Strony zostały wykonane estetycznie, funkcjonalnie i zgodnie z naszymi oczekiwaniami. Na każdym etapie mogliśmy liczyć na pełne wsparcie i szybki kontakt. Dodatkowym plusem była korzystna cena. Zdecydowanie polecam!',
  },
  {
    name: 'Dorota Rosół',
    url: 'https://share.google/zvwyYWRi1YB6i0M2k',
    text: 'Bardzo solidna firma. Zawsze dotrzymują terminu. Zawsze pod telefonem, bez względu na to czy jest dzień wolny, czy dzień pracy. Ogromna wiedza, pracowitość i solidność. Szczerze polecam!',
  },
  {
    name: 'Filip',
    url: 'https://share.google/TCUgVTJVPQhx7fbYu',
    text: 'Strona wykonana na najwyższym poziomie, kontakt wzorowy. Strona zrobiona według moich oczekiwań i wymagań. Podejście super, ludzie z pasją, którzy robią to z czystą przyjemnością. POLECAM SERDECZNIE!',
  },
  {
    name: 'Bartłomiej Stawiarz',
    url: 'https://share.google/uNIY3BHqImLphiScD',
    text: 'Profesjonalne i kreatywne podejście, szybkość działania, mega kontakt, reakcja i obsługa nawet po zakończeniu współpracy! Zdecydowanie polecam!!',
  },
  {
    name: 'Marta Cieśla',
    url: 'https://share.google/TLMjdDD49QGIX2Zxr',
    text: 'Polecam, jakiś czas temu p. Adam stworzył nam dobrą stronę www :)',
  },
];

export const faq = [
  {
    q: 'Ile czasu trwa realizacja strony internetowej?',
    a: 'Landing page (Pakiet Pro) powstaje w około 5–10 dni roboczych, strona firmowa (Pakiet Unique) w 10–15 dni roboczych, a sklep internetowy w 2–6 tygodni, zależnie od zakresu funkcji.',
  },
  {
    q: 'Czy otrzymam fakturę VAT?',
    a: 'Tak, na każdą usługę wystawiam fakturę VAT 23%. Ceny w cenniku są kwotami netto, do których dolicza się podatek VAT.',
  },
  {
    q: 'Co muszę przygotować przed rozpoczęciem współpracy?',
    a: 'Na początek wystarczy ogólny pomysł. Warto przygotować teksty, logo i zdjęcia. Jeśli ich nie masz, przy stronie firmowej i sklepie pomagam dobrać materiały, napisać treści i przygotować identyfikację wizualną.',
  },
  {
    q: 'Czy będę mógł samodzielnie edytować stronę?',
    a: 'Tak. Większość projektów opieram na wygodnym systemie CMS (np. WordPress), w którym zmienisz teksty i zdjęcia bez programowania. Po zakończeniu projektu przeprowadzam szkolenie z obsługi panelu.',
  },
];
