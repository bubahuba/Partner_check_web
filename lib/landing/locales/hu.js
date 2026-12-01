export default {
  tagline: 'A rejt minden telefonszámban',
  headline: 'Véletlen',
  headlineAccent: 'nem létezik',
  subheadline:
    'Mindenkinek van száma. Az utolsó 6 számjegy a külső szín—az én, amit a világnak mutatsz. Fordítsd meg őket, és megjelenik a második szín: a rejtett belső árnyalat. Minden árnyalat hangulatot, személyiséget és pszichológiai jelentést hordoz. A PartnerCheck mindkét réteget felfedezhetedvé teszi—és megtudhatod, ki illik hozzád igazán.',
  chain: [
    { icon: 'person', text: 'Mindenkinek van telefonja' },
    { icon: 'digits', text: 'Minden telefonnak 6 számjegye van' },
    { icon: 'color', text: 'Ezek a számjegyek a külső színed' },
    { icon: 'reverse', text: 'Fordítsd meg őket a belső szín felfedéséhez' },
    { icon: 'mind', text: 'Minden színnek van hangulata, személyisége és jelentése' },
  ],
  punchline: 'Nincs véletlen!',
  dualColor: {
    title: 'Két szín. Két réteg belőled.',
    outerLabel: 'Külső szín',
    outerDescription:
      'A telefonszám utolsó 6 számjegye. A felszíni színed, a személyiség, amit mutatsz.',
    innerLabel: 'Belső szín',
    innerDescription:
      'Ugyanazok a hex számjegyek megfordítva—a kártya alján lévő csík. Rejtett árnyalat: hangulat, temperamentum és pszichológiai aláhangzás.',
  },
  psychology: {
    title: 'A szín több mint kód',
    description:
      'A PartnerCheckben minden árnyalat beszél. Meleg tónusok energiát és nyitottságot sugallnak; hideg tónusok mélységet és visszafogottságot. Telített színek merészek; tompítottak introspektívek. A külső és belső szín együtt teljesebb képet fest arról, ki valaki—és hogy illeszkednek-e a mintáitok.',
    traits: ['Személyiség', 'Hangulat', 'Temperamentum', 'Rejtett jelentés'],
  },
  ordering: {
    title: 'Rendezd, hogy megtaláld a legjobb párost',
    description:
      'Válassz bármelyik kapcsolatot horgonyként, és koppints a diagram ikonra—a lista kompatibilitási pontszám szerint rendeződik. Számít a külső–külső, belső–belső és keresztréteg egyezés. A legerősebb kapcsolatok felkerülnek, hogy egy pillantással lásd a legjobb illeszkedést.',
    hint: 'Bármikor cserélhetsz horgonyt, hogy másnak a szemszögéből rendezd a listát.',
    rankedLabel: 'Rendezve egyezés szerint · horgony: Alex',
    scores: { strong: 'Erős', medium: 'Közepes', low: 'Gyenge' },
    chartCaption: 'Diagram ikon · rendezés egyezésszám szerint',
  },
  favorites: {
    title: 'Készíts kedvencek listát',
    description:
      'Koppints a szívre bármelyik kapcsolatnál, hogy kedvencnek jelöld. Aztán nyisd meg a kedvencek nézetet a felső sávból—a lista a legfontosabb emberekre szűkül, hogy színeket és egyezéseket hasonlíthass anélkül, hogy végiggörgetnéd az összes kapcsolatot.',
    hint: 'Bármikor visszaválthatsz az összes kapcsolatra. A kedvencek az eszközödön maradnak.',
    viewLabel: 'Kedvencek nézet',
    hudOn: 'HUD · kedvencek be',
    heartCaption: 'Szív ikon · kapcsolat megjelölése kedvencként',
  },
  features: [
    {
      title: 'Külső → belső felfedés',
      description:
        'Lapozz a kapcsolatok között és hántsd le a felszínt. A megfordított számjegyekből származó belső szín mindig ott van—várja, hogy meglásd.',
    },
    {
      title: 'Fedezd fel és rangsorold az egyezéseket',
      description:
        'Párosítsd a kapcsolatokat egymás mellett, és érezd a rezgéseket, amikor a színek illeszkednek. Aztán rendezd az egész listát egyezés erőssége szerint, és lásd, ki áll az élen.',
    },
    {
      title: 'Mentsd el, aki számít',
      description:
        'Jelöld szívvel a közel tartani kívánt kapcsolatokat. Építs személyes kedvenc listát, és egy koppintással válts rá, amikor mélyebbre akarsz menni.',
    },
    {
      title: 'Az adataid a tieid maradnak',
      description: 'Általad választott kapcsolatok, helyileg tárolva az eszközödön. Csak olvasási hozzáférés. Nulla szerver.',
    },
  ],
  matchQuestion: 'Illeszkedik, vagy nem?',
  ctaPrimary: 'PartnerCheck letöltése',
  ctaWebApp: 'Futtatás böngészőben',
  ctaSecondary: 'Adatvédelem és engedélyek',
  platforms: 'Elérhető iOS-en és Androidon',
  ui: {
    oneCardTwoLayers: 'Egy kártya · két réteg',
    sameContactReversed: 'Ugyanaz a kapcsolat · számjegyek megfordítva',
    innerColorStrip: 'Belső szín',
    outerTooltip: 'Külső',
    innerTooltip: 'Belső',
  },
  ai: {
    badge: 'Újdonság · AI színértelmezések',
    title: 'Négy árnyalat.',
    titleAccent: 'Három hang.',
    description:
      'Párosíts két telefonszámot, és hagyd, hogy az AI szavakká fordítsa mindkét oldal külső maszkját és belső éhségét—Pszichológia, Haiku vagy Jós. A számjegyek választják a palettát; az értelmezés a ideget.',
    features: [
      {
        title: 'Pszichológia',
        description: 'Egy súrlódás, lejátszva egy hétköznapi jelenetben közöttük.',
      },
      {
        title: 'Haiku',
        description: 'Három sor ugyanabból a négy színből—apró fordulat az utolsóban.',
      },
      {
        title: 'Jós',
        description: 'Színházi jelek a ténylegesen előállított árnyalatokban.',
      },
    ],
    cta: 'Kipróbálás AI-val',
    sampleCaption: 'Minta haiku · véletlen számjegyek, valódi színek',
  },
}
