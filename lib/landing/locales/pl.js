export default {
  tagline: 'Ukryty wzor w każdym numerze telefonu',
  headline: 'Przypadek',
  headlineAccent: 'nie istnieje',
  subheadline:
    'Każda osoba ma numer. Ostatnie 6 cyfr staje się kolorem zewnętrznym—ja, które pokazujesz światu. Odwróć je i pojawi się drugi kolor: ukryty odcień wewnętrzny. Każdy odcień niesie nastrój, osobowość i psychologiczne znaczenie. PartnerCheck pozwala odkryć obie warstwy—i dowiedzieć się, kto naprawdę do Ciebie pasuje.',
  chain: [
    { icon: 'person', text: 'Każda osoba ma telefon' },
    { icon: 'digits', text: 'Każdy telefon ma 6 cyfr' },
    { icon: 'color', text: 'Te cyfry stają się Twoim kolorem zewnętrznym' },
    { icon: 'reverse', text: 'Odwróć je, by odkryć kolor wewnętrzny' },
    { icon: 'mind', text: 'Każdy kolor ma nastrój, osobowość i znaczenie' },
  ],
  punchline: 'Przypadek nie istnieje!',
  dualColor: {
    title: 'Dwa kolory. Dwie warstwy Ciebie.',
    outerLabel: 'Kolor zewnętrzny',
    outerDescription:
      'Ostatnie 6 cyfr numeru telefonu. Twój kolor powierzchniowy, osobowość, którą pokazujesz.',
    innerLabel: 'Kolor wewnętrzny',
    innerDescription:
      'Te same cyfry hex odwrócone—pasek u dołu tej samej karty. Ukryty odcień: nastrój, temperament i psychologiczny podtekst.',
  },
  psychology: {
    title: 'Kolor to coś więcej niż kod',
    description:
      'W PartnerCheck każdy odcień coś mówi. Ciepłe tony sugerują energię i otwartość; chłodne—głębię i powściągliwość. Nasycone barwy są odważne; stonowane—introspektywne. Kolory zewnętrzny i wewnętrzny razem dają pełniejszy obraz tego, kim ktoś jest—i czy wasze wzorce się zgadzają.',
    traits: ['Osobowość', 'Nastrój', 'Temperament', 'Ukryte znaczenie'],
  },
  ordering: {
    title: 'Sortuj, by znaleźć najlepsze dopasowanie',
    description:
      'Wybierz dowolny kontakt jako kotwicę i dotknij ikony wykresu—lista uporządkuje się według wyniku zgodności. Liczą się dopasowania zewnętrzne, wewnętrzne i między warstwami. Najsilniejsze połączenia wędrują na górę, by od razu zobaczyć najlepszy fit.',
    hint: 'W każdej chwili zmień kotwicę, by uszeregować listę z perspektywy kogoś innego.',
    rankedLabel: 'Uporządkowane według dopasowania · kotwica: Alex',
    scores: { strong: 'Silne', medium: 'Średnie', low: 'Słabe' },
    chartCaption: 'Ikona wykresu · sortuj według liczby dopasowań',
  },
  favorites: {
    title: 'Stwórz listę ulubionych',
    description:
      'Dotknij serca przy kontakcie, by oznaczyć go jako ulubiony. Następnie otwórz widok ulubionych z górnego paska—lista zawęzi się do osób, na których najbardziej Ci zależy, by porównywać kolory i dopasowania bez przewijania wszystkich kontaktów.',
    hint: 'W każdej chwili wróć do wszystkich kontaktów. Ulubione pozostają zapisane na urządzeniu.',
    viewLabel: 'Widok ulubionych',
    hudOn: 'HUD · ulubione włączone',
    heartCaption: 'Ikona serca · oznacz kontakt jako ulubiony',
  },
  features: [
    {
      title: 'Odsłonięcie zewnętrzny → wewnętrzny',
      description:
        'Przewijaj kontakty i zdejmuj powierzchnię. Wewnętrzny kolor z odwróconych cyfr zawsze tam jest—czeka, aż go zobaczysz.',
    },
    {
      title: 'Odkrywaj i rankuj dopasowania',
      description:
        'Ustaw kontakty obok siebie i poczuj wibracje, gdy kolory się zgadzają. Potem posortuj całą listę według siły dopasowania i zobacz, kto jest na szczycie.',
    },
    {
      title: 'Zapisz tych, na których zależy',
      description:
        'Oznacz sercem kontakty, które chcesz mieć blisko. Zbuduj osobistą listę ulubionych i jednym dotknięciem przełącz się na nią, gdy chcesz zagłębić się dalej.',
    },
    {
      title: 'Twoje dane zostają Twoje',
      description: 'Wybrane kontakty, przechowywane lokalnie na urządzeniu. Dostęp tylko do odczytu. Zero serwerów.',
    },
  ],
  matchQuestion: 'Pasuje, czy nie?',
  ctaPrimary: 'Pobierz PartnerCheck',
  ctaWebApp: 'Uruchom w przeglądarce',
  ctaSecondary: 'Prywatność i uprawnienia',
  platforms: 'Dostępne na iOS i Android',
  ui: {
    oneCardTwoLayers: 'Jedna karta · dwie warstwy',
    sameContactReversed: 'Ten sam kontakt · cyfry odwrócone',
    innerColorStrip: 'Kolor wewnętrzny',
    outerTooltip: 'Zewnętrzny',
    innerTooltip: 'Wewnętrzny',
  },
  ai: {
    badge: 'Nowość · odczyty AI kolorów',
    title: 'Cztery barwy.',
    titleAccent: 'Trzy głosy.',
    description:
      'Połącz dwa numery telefonów i pozwól AI przetłumaczyć zewnętrzną maskę i wewnętrzny apetyt każdej strony na słowa—Psychologia, Haiku lub Wróżbita. Cyfry wybierają paletę; odczyt wybiera nerw.',
    features: [
      {
        title: 'Psychologia',
        description: 'Jedno tarcie, rozegrane w zwykłej scenie między nimi.',
      },
      {
        title: 'Haiku',
        description: 'Trzy linie z tych samych czterech kolorów—mały zwrot w ostatniej.',
      },
      {
        title: 'Wróżbita',
        description: 'Teatralne omeny osadzone w odcieniach, które naprawdę wygenerowałeś.',
      },
    ],
    cta: 'Wypróbuj z AI',
    sampleCaption: 'Przykładowe haiku · losowe cyfry, prawdziwe kolory',
  },
}
