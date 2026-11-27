export const ORDER_URL = 'https://shop.logicash.se/order/2388';
export const ORDER_LABEL = 'Beställ Och Ta Med';

export const RESTAURANT_INFO = {
  name: 'The Salt',
  subtitle: 'Indian Köket & Juice Bar',
  streetAddress: 'Karmstolsvägen 2',
  cityArea: 'Enskede, Stockholm',
  fullAddress: 'Karmstolsvägen 2, Enskede, Stockholm',
  placesQuery: 'Karmstolsvägen 2, Enskede, Stockholm',
  placesFallbackQuery: 'Karmstolvagen 2 Enskede Stockholm',
  phoneDisplay: '+468508080001',
  phoneHref: 'tel:+468508080001',
  lunchHours: 'Måndag – Fredag 11:00 – 14:30',
} as const;

export type DietaryTag = 'vegetarisk' | 'vegansk' | 'mild' | 'mellan' | 'stark' | 'mycket-stark' | 'alkoholfri';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description?: string;
  tags?: DietaryTag[];
  dineInOnly?: boolean;
}

export interface MenuSubGroup {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  groups: MenuSubGroup[];
}

export interface LunchDayMenu {
  id: 'mandag' | 'tisdag' | 'onsdag' | 'torsdag' | 'fredag';
  day: string;
  dishes: MenuItem[];
}

export const ALLERGY_NOTICE =
  'Om ni är allergisk mot nötter eller något annat livsmedel, vänligen meddela personalen.';

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'forratter',
    label: 'Förrätter',
    shortLabel: 'Förrätter',
    subtitle: 'Krispiga förrätter, soppor och fräscha sallader serverade med husets chutney.',
    groups: [
      {
        id: 'forratter-list',
        title: 'Förrätter & Sallader',
        items: [
          {
            id: 'papadam',
            name: 'Papadam',
            price: '65:-',
            description: 'Stora krispigt bröd. Serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'vegetarisk-samosa',
            name: 'Vegetarisk Samosa',
            price: '65:-',
            description: 'Vegetarisk pirog, Serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'vegetarisk-shingara',
            name: 'Vegetarisk shingara.',
            price: '75:-',
            description: 'Vegetarisk pirog, Serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'dal-soup',
            name: 'Dal Soup',
            price: '99:-',
            description:
              'Röda och gula linser tillagas med ingefära, vitlök, koriander, tomat, grön chili,lök och säsongen grönsaker.',
            tags: ['vegetarisk', 'mellan'],
          },
          {
            id: 'dal-poori',
            name: 'Dal Poori',
            price: '85:-',
            description: 'Spenat biffar serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'koriander-pakoras',
            name: 'Koriander Pakoras',
            price: '85:-',
            description: 'Friterad färsk korianderbiffar. Serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'onion-bhazi',
            name: 'Onion Bhazi.',
            price: '85:-',
            description: 'Friterad lökbiffar. serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'panir-pakoras',
            name: 'Panir Pakoras.',
            price: '79:-',
            description: 'Friterad färskost serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'spenat-pakoras',
            name: 'Spenat Pakoras',
            price: '85:-',
            description: 'Friterad linsbröd. serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'prawn-on-a-stick',
            name: 'Prawn on a stick',
            price: '105:-',
            description: 'Friterad räkor. serveras med två oliker chutney.',
            tags: ['mild'],
          },
          {
            id: 'paneer-shaslig',
            name: 'Paneer Shaslig.',
            price: '89:-',
            description: 'Spett med färsk ost som marinerad i kryddor. Serveras med två oliker chutney.',
            tags: ['vegetarisk', 'mellan'],
          },
          {
            id: 'mango-kyckling-sallad',
            name: 'Mango kyckling sallad',
            price: '105:-',
            description:
              'Kyckling, mango, paprika, rödlök, koriander, sesamolja, cashewnötter, tomat, gurka, sallad serveras med chutney.',
            tags: ['mild'],
          },
          {
            id: 'smor-stekt-gronsaker-sallad',
            name: 'Smör Stekt grönsaker sallad',
            price: '99:-',
            description:
              'Säsongens grönsaker, ost, cashewnötter, tomat, gurka, mixsallad serveras med chutney.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'smor-stekt-kyckling-sallad',
            name: 'Smör Stekt Kyckling Sallad.',
            price: '105:-',
            description:
              'Grill kycklingfilé, säsongens grönsaker,ost, cashewnötter, tomat, gurka, mixsallad serveras med chutney.',
            tags: ['mild'],
          },
          {
            id: 'vanliga-sallad',
            name: 'Vanliga sallad.',
            price: '65:-',
            description:
              'Iceberg, morötter, sallad råsi, tomat, gurka, olivolja och kockens kryddmix serveras med chutney.',
            tags: ['vegetarisk', 'mild'],
          },
        ],
      },
    ],
  },
  {
    id: 'huvudratterna',
    label: 'Huvudrätterna',
    shortLabel: 'Huvudrätter',
    subtitle: 'Milda Rätter, Ceylon och Typiska Rätter tillagade med omsorg och utsökta kryddor.',
    groups: [
      {
        id: 'tikka-butter-masala',
        title: 'Milda Rätter — Tikka Butter Masala',
        description:
          'Tandoorimarinerad Grillad Tillagad cashewnötter och tamatbaserad currysås. Välj mellan vanliga eller med Mango.',
        items: [
          { id: 'tbm-chicken', name: 'Chicken', price: '(225-230):-', tags: ['mild'] },
          { id: 'tbm-garlic-chicken', name: 'Garlic chicken', price: '(230-230):-', tags: ['mild'] },
          { id: 'tbm-kungsrakor', name: 'Kungsräkor', price: '(259-265):-', tags: ['mild'] },
          { id: 'tbm-panir', name: 'Panir', price: '(230-235):-', tags: ['vegetarisk', 'mild'] },
          { id: 'tbm-lamm', name: 'Lamm', price: '(249-255):-', tags: ['mild'] },
          {
            id: 'tbm-mixed-vegetables',
            name: 'Mixed vegetables',
            price: '(215-220):-',
            tags: ['vegetarisk', 'mild'],
          },
        ],
      },
      {
        id: 'korma',
        title: 'Milda Rätter — Korma',
        description: 'Tilllagad russin, pistage, kokos och cashewnötter currysås.',
        items: [
          { id: 'korma-chicken', name: 'Chicken', price: '235:-', tags: ['mild'] },
          { id: 'korma-chili-chicken', name: 'Chili chicken', price: '240:-', tags: ['mild'] },
          { id: 'korma-lamm', name: 'Lamm', price: '249:-', tags: ['mild'] },
          { id: 'korma-panir', name: 'Panir', price: '235:-', tags: ['vegetarisk', 'mild'] },
          { id: 'korma-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mild'] },
          { id: 'korma-beef', name: 'Beef', price: '240:-', tags: ['mild'] },
          {
            id: 'korma-mixed-vegetables',
            name: 'Mixed vegetables',
            price: '220:-',
            tags: ['vegetarisk', 'mild'],
          },
        ],
      },
      {
        id: 'ceylon',
        title: 'Ceylon',
        description: 'Ceylonrätterna är tillagade med kokos, lime, cashewnötter . Välj mellan...',
        items: [
          { id: 'ceylon-chicken', name: 'Chicken', price: '245:-', tags: ['mild'] },
          { id: 'ceylon-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mild'] },
          {
            id: 'ceylon-goan-chicken',
            name: 'Goan chicken',
            price: '245:-',
            description: 'Kycklinggryta med russin,kokos, cashewnötter, pistage, mandel, mango.',
            tags: ['mild'],
          },
        ],
      },
      {
        id: 'typiska-ratter',
        title: 'Typiska Rätter',
        items: [
          {
            id: 'vitlok-kyckling',
            name: 'Vitlök kyckling (mellan/stark)',
            price: '240:-',
            description:
              'Typiska Rätter tillagad med färska vitlök, ingefära, färsk koriander och två olika currysås.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'lamm-garlic',
            name: 'Lamm Garlic (mellan/stark)',
            price: '249:-',
            description:
              'Typiska Rätter tillagad med färska vitlök, ingefära, färsk koriander och två olika currysås.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'kramig-anka',
            name: 'Krämig Anka (mild)',
            price: '270:-',
            description:
              'Typiska Rätter tillagad med ingefära, vitlök, cashewnötter, mandel, pistage, kokosmjölk, russin och i två olika currysås.',
            tags: ['mild'],
          },
        ],
      },
    ],
  },
  {
    id: 'klassiska-traditionella',
    label: 'Klassiska & Traditionella Rätter',
    shortLabel: 'Klassiska & Curry',
    subtitle: 'Karai i järnform, Balti samt klassiska heta grytor som Sambal, Vindaloo, Madras och Jalfrezi.',
    groups: [
      {
        id: 'the-salt-karai',
        title: 'Klassiska Rätter — The Salt Karai (Mellan/Stark)',
        description:
          'Klassisk rätt tillagad med paprika,lök,grön chili, ingefära, tomat, färsk koriander och kryddig karaisås. Serveras i en speciell järnform. Välj mellan...',
        items: [
          { id: 'karai-kyckling', name: 'Kyckling', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'karai-garlic-kyckling', name: 'Garlic kyckling', price: '245:-', tags: ['mellan', 'stark'] },
          { id: 'karai-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'karai-beef', name: 'Beef', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'karai-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark'] },
          { id: 'karai-panir', name: 'Panir', price: '240:-', tags: ['vegetarisk', 'mellan', 'stark'] },
          {
            id: 'karai-mixed-vegetables',
            name: 'Mixed vegetables',
            price: '220:-',
            tags: ['vegetarisk', 'mellan', 'stark'],
          },
          {
            id: 'karai-mix',
            name: 'Mix(kyckling,lamm, king prawn)',
            price: '259:-',
            tags: ['mellan', 'stark'],
          },
        ],
      },
      {
        id: 'the-salt-balti',
        title: 'Klassiska Rätter — The Salt Balti (mellan/Stark)',
        description:
          'Klassisk rätt tillagad med paprika, lök, ingefära, purjolök, koriander, tomat, baltikryddblandning currysås. Välj mellan...',
        items: [
          { id: 'balti-kyckling', name: 'Kyckling', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'balti-mango-kyckling', name: 'Mango kyckling', price: '245:-', tags: ['mellan', 'stark'] },
          { id: 'balti-garlic-kyckling', name: 'Garlic kyckling', price: '245:-', tags: ['mellan', 'stark'] },
          { id: 'balti-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'balti-beef', name: 'Beef', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'balti-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark'] },
          { id: 'balti-panir', name: 'Panir', price: '240:-', tags: ['vegetarisk', 'mellan', 'stark'] },
          {
            id: 'balti-mixed-vegetable',
            name: 'Mixed vegetable',
            price: '220:-',
            tags: ['vegetarisk', 'mellan', 'stark'],
          },
          {
            id: 'balti-mix',
            name: 'Mix(kyckling,lamm, scampi)',
            price: '269:-',
            tags: ['mellan', 'stark'],
          },
        ],
      },
      {
        id: 'sambal',
        title: 'Traditionella Rätter — Sambal',
        description:
          'Traditional rätt tillagad med vitlök, ingefära, färsk koriander,grön chili, Sambalkryddblandning i curry och tomatsås. Välj mellan mellan Stark, Stark och mycket stark. Välj mellan...',
        items: [
          { id: 'sambal-kyckling', name: 'Kyckling', price: '239:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'sambal-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'sambal-beef', name: 'Beef', price: '239:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'sambal-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'sambal-panner', name: 'Panner', price: '239:-', tags: ['vegetarisk', 'mellan', 'stark', 'mycket-stark'] },
        ],
      },
      {
        id: 'vindaloo',
        title: 'Traditionella Rätter — Vindaloo',
        description:
          'Traditional rätt tillagad med vitlök, ingefära, färsk koriander,grön chili ,Vindalookryddblanding i curry och tomatsås. Välj mellan mellan Stark, Stark och mycket stark. Välj mellan...',
        items: [
          { id: 'vindaloo-kyckling', name: 'Kyckling', price: '245:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'vindaloo-lamm', name: 'Lamm', price: '255:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'vindaloo-beef', name: 'Beef', price: '245:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'vindaloo-kungsrakor', name: 'Kungsräkor', price: '265:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'vindaloo-panir', name: 'Panir', price: '245:-', tags: ['vegetarisk', 'mellan', 'stark', 'mycket-stark'] },
        ],
      },
      {
        id: 'madras',
        title: 'Traditionella Rätter — Madras',
        description:
          'Traditional rätt tillagad med vitlök, ingefära, färsk koriander,grön chili, Madras kryddblandning i curry och tomatsås. Välj mellan mellan Stark, Stark och mycket stark. Välj mellan...',
        items: [
          { id: 'madras-kyckling', name: 'Kyckling', price: '239:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'madras-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'madras-beef', name: 'Beef', price: '239:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'madras-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark', 'mycket-stark'] },
          { id: 'madras-panir', name: 'Panir', price: '239:-', tags: ['vegetarisk', 'mellan', 'stark', 'mycket-stark'] },
        ],
      },
      {
        id: 'kashmiri-masala',
        title: 'Traditionella Rätter — Kashmiri Masala(Jalfrezi)',
        description:
          'Traditional rätt tillagad med lök, paprika, grön chili, färska tomater, färska koriander, ingefära, och blandning två olika currysås. Välj mellan mellan Stark och stark. Välj mellan....',
        items: [
          { id: 'kashmiri-kyckling', name: 'Kyckling', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'kashmiri-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'kashmiri-beef', name: 'Beef', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'kashmiri-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark'] },
          { id: 'kashmiri-panir', name: 'Panir', price: '240:-', tags: ['vegetarisk', 'mellan', 'stark'] },
          {
            id: 'kashmiri-mixed-vegetables',
            name: 'Mixed vegetables',
            price: '220:-',
            tags: ['vegetarisk', 'mellan', 'stark'],
          },
        ],
      },
      {
        id: 'hot-chili-lime',
        title: 'Traditionella Rätter — Hot chili lime',
        description:
          'Traditional rätt tillagad med lök, paprika, grön chili, färska tomater, färska koriander, ingefära, lime och blandning två olika currysås. Välj mellan mellan Stark och stark. Välj mellan....',
        items: [
          { id: 'hcl-kyckling', name: 'Kyckling', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'hcl-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'hcl-beef', name: 'Beef', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'hcl-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark'] },
          { id: 'hcl-panir', name: 'Panir', price: '240:-', tags: ['vegetarisk', 'mellan', 'stark'] },
          {
            id: 'hcl-mixed-vegetables',
            name: 'Mixed vegetables',
            price: '220:-',
            tags: ['vegetarisk', 'mellan', 'stark'],
          },
        ],
      },
    ],
  },
  {
    id: 'kombinationer-bangaliska',
    label: 'Kombinationer & Bangaliska Rätter',
    shortLabel: 'Bangaliska & Spenat',
    subtitle: 'Spenat- och linkombinationer samt autentiska bengaliska långkok.',
    groups: [
      {
        id: 'spenat-med',
        title: 'Kombinationer Rätter — Spenat Med (Mellan/ Stark)',
        description: 'Tillagad med bladspenat, tomater, ingefära, vitlök,lök, och två olika currysås. Välj mellan...',
        items: [
          { id: 'spenat-kyckling', name: 'Kyckling', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'spenat-lamm', name: 'Lamm', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'spenat-beff', name: 'Beff', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'spenat-kungsrakor', name: 'Kungsräkor', price: '269:-', tags: ['mellan', 'stark'] },
        ],
      },
      {
        id: 'dal-gosh',
        title: 'Dal Gosh (Mellan/Stark)',
        description: 'Tillagad med bladspenat, tomater, ingefära, vitlök,lök, och två olika currysås. Välj mellan...',
        items: [
          { id: 'dal-gosh-kyckling', name: 'Kyckling Dal Gosh', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'dal-gosh-lamm', name: 'Lamm Dal Gosh', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'dal-gosh-beef', name: 'Beef Dal Gosh', price: '240:-', tags: ['mellan', 'stark'] },
          { id: 'dal-gosh-kungsrakor', name: 'Kungsräkor Dal Gosh', price: '269:-', tags: ['mellan', 'stark'] },
          {
            id: 'zucchini-med-rakor',
            name: 'Zucchini med Räkor',
            price: '249:-',
            description:
              'En Favorit rätt Zucchini, Stekt med tiger Räkor, grön chili, färska vitlök, ingefära, spiskummin, lök, färska koriander Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'vendi-med-rakor',
            name: 'Vendi med Räkor',
            price: '249:-',
            description:
              'En Favorit rätt Okra, med tiger räkor Stekt med grön chili, färska vitlök, ingefära, spiskummin, lök, färska koriander och Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
        ],
      },
      {
        id: 'bangaliska-varmratter',
        title: 'Smaka Av Bangaliska Varmrätter',
        items: [
          {
            id: 'nihari',
            name: 'Nihari',
            price: '289:-',
            description: 'Traditional lammläggsgryta från mogulriket långkok . Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'kala-bhuna',
            name: 'Kala Bhuna',
            price: '279:-',
            description:
              'Traditional nötköttsgryta från långkok med färska tomat, rostad lök, färsk koriander,lök . Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'hash-bhuna',
            name: 'Hash Bhuna',
            price: '279:-',
            description:
              'Klassisk bengalisk rätt, Ankkötsfile med smak av spiskummin, svartpeppar, vitlök, ingefära, färsk koriander. Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
          {
            id: 'sorisha-lax',
            name: 'Sorisha Lax',
            price: '245:-',
            description:
              'Favorit bengalisk rätt, laxfilé med smak av Senapsfrön, spiskummin, vitlök, lök, grön chili, ingefära, färska koriander. Välj mellan mellan och stark.',
            tags: ['mellan', 'stark'],
          },
        ],
      },
    ],
  },
  {
    id: 'grillad-vegetariska',
    label: 'Grillad & Vegetariska Rätter',
    shortLabel: 'Tandoori & Vego',
    subtitle: 'Tandoorigrillade rätter i rykande het järnform och smakrika vegetariska klassiker.',
    groups: [
      {
        id: 'grillad-ratter',
        title: 'Grillad Rätter',
        description:
          'Alla våra tandoorirätter grillas i lerugn och serveras i en rykande het järnform med paprika, lök ,stekta grönsaker och en nötig tomatbaserad currysås.',
        items: [
          {
            id: 'chicken-tikka-sizlar',
            name: 'Chicken Tikka Sizlar',
            price: '239:-',
            description: 'Tandoorimarinerad kycklingfilé grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'garlic-chicken-sizlar',
            name: 'Garlic Chicken Sizlar',
            price: '249:-',
            description: 'Vitlök och cashewnötter marinerad kycklingfilé grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'chili-chicken-sizlar',
            name: 'Chili Chicken Sizlar',
            price: '249:-',
            description: 'Chili marinerad kycklingfilé grillad i lerugn.',
            tags: ['stark'],
          },
          {
            id: 'mix-chicken-sizlar',
            name: 'Mix Chicken Sizlar',
            price: '249:-',
            description: 'En kombination av ovanstående rätter.',
            tags: ['mellan'],
          },
          {
            id: 'lammfile-sizlar',
            name: 'Lammfile Sizlar',
            price: '259:-',
            description: 'Tandoorimarinerad lammfile grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'lammracks',
            name: 'Lammracks',
            price: '269:-',
            description: 'Lammracks marinerad i färsk ingefära, spiskummin,senapsfrön, chili och örter.',
            tags: ['mellan'],
          },
          {
            id: 'mix-grill-sizlar',
            name: 'Mix Grill Sizlar',
            price: '269:-',
            description: 'Tandoorimarinerad kycklingfilé, lammfile och kungsräkor grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'king-prawn-sizlar',
            name: 'King Prawn Sizlar',
            price: '269:-',
            description: 'Tandoorimarinerad kungsräkor grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'laxfile-sizlar',
            name: 'Laxfilé Sizlar',
            price: '249:-',
            description: 'Tandoorimarinerad laxfilé grillad i lerugn.',
            tags: ['mild'],
          },
          {
            id: 'husets-fisk-grill-sizlar',
            name: 'Husets fisk grill Sizlar',
            price: '269:-',
            tags: ['mild'],
          },
        ],
      },
      {
        id: 'vegetariska-ratter',
        title: 'Vegetariska Rätter',
        items: [
          {
            id: 'palak-panir',
            name: 'Palak Panir',
            price: '240:-',
            description:
              'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås. Välj mellan mild, mellan och stark.',
            tags: ['vegetarisk', 'mild', 'mellan', 'stark'],
          },
          {
            id: 'pumpkin-panir',
            name: 'Pumpkin Panir',
            price: '240:-',
            description:
              'Färsk pumpa tillagad med vår hemgjorda färskost i två olika currysås . Välj mellan mild och mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
          {
            id: 'mator-panir',
            name: 'Mator Panir',
            price: '240:-',
            description:
              'Färsk grönaätor tillagad med vår hemgjorda färskost i två olika currysås. Välj mellan mild och mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
          {
            id: 'eggplant-chickpeas',
            name: 'Eggplant Chickpeas',
            price: '240:-',
            description:
              'Aubergine och kikärtor som tillagas i en currybaserad tomatsås med grön chili, koriander,lök ,vitlök. Välj mellan mild och mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
          {
            id: 'spenat-chickpeas',
            name: 'Spenat chickpeas',
            price: '235:-',
            description:
              'Färsk spenat och kikärtor tillagas med tomat,lök, vitlök, grön chili currysås. Välj mellan mild och mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
          {
            id: 'sabji-kofta',
            name: 'Sabji Kofta',
            price: '240:-',
            description: 'Friterade grönsaksbiffar serveras i en krämig gryta.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'dal-makhni',
            name: 'Dal Makhni',
            price: '235:-',
            description:
              'Olika sorters linser tillagad med vitlök, lök, ingefära, tomat, färsk koriander och i två olika currysås. Välj mellan mild mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
          {
            id: 'tarka-dal',
            name: 'Tarka Dal',
            price: '235:-',
            description:
              'Linsgryta gjord på gula linser, lök, vitlök, grön chili, färsk koriander, och torkad chili. Välj mellan mild och mellan.',
            tags: ['vegetarisk', 'mild', 'mellan'],
          },
        ],
      },
    ],
  },
  {
    id: 'special-brod',
    label: 'Huset Special & Bröd',
    shortLabel: 'Special & Bröd',
    subtitle: 'Rashna, aromatisk Biryani, Thali för servering i restaurangen och nygräddat naanbröd.',
    groups: [
      {
        id: 'rashna',
        title: 'Huset Special — Rashna',
        description:
          'Stekta bladspenat tillagad med lök, vitlök, paprika, grön chili, rödlök, cashewnötter, färska tomater och färsk koriander. Serveras med naan bröd,ris och raita sås. Välj mellan...',
        items: [
          { id: 'kyckling-rashna', name: 'Kyckling Rashna', price: '249:-', tags: ['mellan'] },
          { id: 'scampi-rashna', name: 'Scampi Rashna', price: '259:-', tags: ['mellan'] },
        ],
      },
      {
        id: 'biryani',
        title: 'Huset Special — Biryani',
        description:
          'Stekt saffransris tillagad med russin, cashewnötter, rostad lök och kockens egna kryddmix. Serveras med en Traditionell kryddig currysås och raita sås. Välj mellan mellan och stark. Välj mellan...',
        items: [
          { id: 'kyckling-biryani', name: 'Kyckling Biryani', price: '230:-', tags: ['mellan', 'stark'] },
          { id: 'lamm-biryani', name: 'Lamm Biryani', price: '249:-', tags: ['mellan', 'stark'] },
          { id: 'beef-biryani', name: 'Beef biryani', price: '230:-', tags: ['mellan', 'stark'] },
          { id: 'scampi-biryani', name: 'Scampi Biryani', price: '259:-', tags: ['mellan', 'stark'] },
        ],
      },
      {
        id: 'thali',
        title: 'Huset Special — Thali',
        items: [
          {
            id: 'special-thali',
            name: 'The Salt (Special Thali)',
            price: '289:-',
            description:
              'Kockens utvalda tre små kyckling, lamm rätter med ris, naan bröd och tillbehör.( ej avhämtning)',
            dineInOnly: true,
          },
          {
            id: 'vegetable-thali',
            name: 'The Salt (vegetable Thali)',
            price: '279:-',
            description:
              'Kockens utvalda tre små vegetarisk rätter med ris, naan bröd och tillbehör.( ej avhämtning)',
            tags: ['vegetarisk'],
            dineInOnly: true,
          },
        ],
      },
      {
        id: 'brod',
        title: 'Bröd',
        description:
          'Naanbrödet bakas av vetemjöl, yoghurt, mjölk och ägg vilket gör det saftigt och gott. Sedan gräddas brödet i lerugn.',
        items: [
          { id: 'naturell-naan', name: 'Naturell Naan', price: '45:-', tags: ['vegetarisk'] },
          { id: 'vitlok-naan', name: 'Vitlök Naan', price: '50:-', description: '(vitlök & persilja)', tags: ['vegetarisk'] },
          { id: 'masala-naan', name: 'Masala Naan', price: '50:-', description: '(svart kummin &sesam)', tags: ['vegetarisk'] },
          { id: 'panir-naan', name: 'Panir Naan', price: '55:-', description: '(färskost & örter)', tags: ['vegetarisk'] },
          {
            id: 'garlic-panir-naan',
            name: 'Garlic Panir Naan',
            price: '60:-',
            description: '(vitlök, färskost & örter)',
            tags: ['vegetarisk'],
          },
          {
            id: 'peshwaari-naan',
            name: 'Peshwaari Naan',
            price: '65:-',
            description: '( pistage, mandel, cashewnötter, kokos, russin & honung)',
            tags: ['vegetarisk'],
          },
          { id: 'parata', name: 'Parata', price: '55:-', description: '(Smörstekt bröd på rågmjöl)', tags: ['vegetarisk'] },
          { id: 'chapati', name: 'Chapati', price: '45:-', description: '(stekt tunt bröd bakat på rågmjöl)', tags: ['vegetarisk'] },
        ],
      },
    ],
  },
  {
    id: 'barn-tillbehor-desserter',
    label: 'Barn Meny, Tillbehör & Desserter',
    shortLabel: 'Barn & Dessert',
    subtitle: 'Milda favoriter för de yngre gästerna, klassiska tillbehör och söta avslutningar.',
    groups: [
      {
        id: 'barn-meny',
        title: 'Barn Meny',
        items: [
          {
            id: 'barn-tbm-chicken',
            name: 'Tikka Butter Masala — Chicken',
            price: '135:-',
            description:
              'Tandoorimarinerad Grillad Tillagad cashewnötter och tamatbaserad currysås. Välj mellan vanliga eller med Mango.',
            tags: ['mild'],
          },
          {
            id: 'barn-tbm-mango-chicken',
            name: 'Tikka Butter Masala — Mango Chicken',
            price: '140:-',
            description:
              'Tandoorimarinerad Grillad Tillagad cashewnötter och tamatbaserad currysås. Välj mellan vanliga eller med Mango.',
            tags: ['mild'],
          },
          {
            id: 'barn-tbm-panir',
            name: 'Tikka Butter Masala — Panir',
            price: '135:-',
            description:
              'Tandoorimarinerad Grillad Tillagad cashewnötter och tamatbaserad currysås. Välj mellan vanliga eller med Mango.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'barn-chicken-korma',
            name: 'Chicken Korma',
            price: '135:-',
            description: 'Tilllagad russin, pistage, kokos och cashewnötter currysås.',
            tags: ['mild'],
          },
          {
            id: 'barn-panir-korma',
            name: 'Panir Korma',
            price: '135:-',
            description: 'Tilllagad russin, pistage, kokos och cashewnötter currysås.',
            tags: ['vegetarisk', 'mild'],
          },
          {
            id: 'barn-chicken-tikka-sizlar',
            name: 'Chicken Tikka Sizlar',
            price: '135:-',
            description:
              'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås. Välj mellan utan skal små räkor eller med skal små räkor.',
            tags: ['mild'],
          },
          {
            id: 'barn-palak-panir',
            name: 'Palak Panir',
            price: '135:-',
            description:
              'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås. Välj mellan mild, mellan och stark.',
            tags: ['vegetarisk', 'mild', 'mellan', 'stark'],
          },
        ],
      },
      {
        id: 'tillbehor',
        title: 'Tillbehör',
        items: [
          {
            id: 'pickles-chutney',
            name: 'Pickles & Chutney',
            price: '40:-',
            description: 'Chili pickles/Mixed pickles/Mango chutney/Tamarind chutney.',
            tags: ['vegetarisk'],
          },
          {
            id: 'mintsas',
            name: 'Mintsås',
            price: '40:-',
            description: 'Kall yoghurtsås med färsk mynta och grön chili.',
            tags: ['vegetarisk'],
          },
          {
            id: 'raita',
            name: 'Raita',
            price: '30:-',
            description: 'Kall yoghurtsås med gurka, tomat,färsk örter och spiskummin.',
            tags: ['vegetarisk'],
          },
          { id: 'saffran-ris', name: 'Saffran Ris', price: '59:-', tags: ['vegetarisk'] },
          { id: 'basmati-ris', name: 'Basmati ris', price: '40:-', tags: ['vegetarisk'] },
        ],
      },
      {
        id: 'desserter',
        title: 'Desserter',
        items: [
          {
            id: 'kulfi',
            name: 'Kulfi',
            price: '75:-',
            description: 'Hemgjord glass med russin, kokos, pistagenötter, cashewnötter och saffran.',
            tags: ['vegetarisk'],
          },
          {
            id: 'glass',
            name: 'Glass',
            price: '69:-',
            description: 'Vanilj, Chocolate, Strawberry, Coconut, pistage och Mango.',
            tags: ['vegetarisk'],
          },
          {
            id: 'sorbet',
            name: 'Sorbet',
            price: '69:-',
            description: 'Hallon/Mango/passion/kokos/Citrus.',
            tags: ['vegetarisk'],
          },
          {
            id: 'vanilla-creme-brulee',
            name: 'Vanilla Creme Brulee',
            price: '85:-',
            description:
              'Vaniljstång, vispgrädde, mjölk, äggulor, strösocker och råsocker serveras med vanilj glass.',
            tags: ['vegetarisk'],
          },
          {
            id: 'chocolate-fondant',
            name: 'Chocolate Fondant',
            price: '85:-',
            description:
              'Mörk choklad, smör, ägg, kakao, strösocker, vanligt mjöl Serveras med vanilj glass eller sorbet.',
            tags: ['vegetarisk'],
          },
        ],
      },
    ],
  },
  {
    id: 'drycker-juice-bar',
    label: 'Drycker, Juice Bar & Öl/Vin',
    shortLabel: 'Drycker & Bar',
    subtitle: 'Lassi, färskpressade juicer, shakes, veganska shakes, masala chai, läsk, öl och alkoholfritt vin.',
    groups: [
      {
        id: 'dricker-lassi',
        title: 'Dricker — Lassi',
        items: [
          {
            id: 'shahi-lassi',
            name: 'Shahi Lassi',
            price: '79:-',
            description: 'En traditionell shahi Lassi smaksatt yoghurtdryck med saffran, kardemumma och pistage.',
            tags: ['alkoholfri'],
          },
          {
            id: 'mango-lassi',
            name: 'Mango Lassi',
            price: '70:-',
            description: 'En populär Lassi smaksatt yoghurtdryck med mango.',
            tags: ['alkoholfri'],
          },
          {
            id: 'salt-lassi',
            name: 'Salt Lassi',
            price: '65:-',
            description: 'En populär Lassi smaksatt yoghurtdryck med rock salt, mynta och spiskummin.',
            tags: ['alkoholfri'],
          },
        ],
      },
      {
        id: 'juices',
        title: 'Juices',
        items: [
          { id: 'power-of-messi', name: 'Power of Messi', price: '75:-', description: 'Mango,Passion fruit, Ginger, mynta, Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'strong-man', name: 'Strong Man', price: '75:-', description: 'Apelsin,Passion fruit, Ginger,Kiwi, Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'halk-energy', name: 'Halk Energy', price: '75:-', description: 'Pineapple, Passion fruit, Ginger, Lemon,Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'king-of-green', name: 'King of Green', price: '75:-', description: 'Pineapple, Cucumber, Lemon, Kiwi,Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'spidermans-stamina', name: 'Spiderman’s Stamina', price: '75:-', description: 'Apple, Pineapple, Passion fruit,Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'tropisks-energi', name: 'Tropisk’s Energi', price: '75:-', description: 'Apelsin, pineapple, Carrot, Lemon, Ginger,Ice', tags: ['vegansk', 'alkoholfri'] },
          { id: 'steel-man', name: 'Steel Man', price: '75:-', description: 'Apple, Strawberry, Kiwi, Ginger, Ice.', tags: ['vegansk', 'alkoholfri'] },
          { id: 'extreme-energy', name: 'Extreme Energy', price: '75:-', description: 'Apple, Strawberry, Banana, Ginger,Ice.', tags: ['vegansk', 'alkoholfri'] },
        ],
      },
      {
        id: 'shakes',
        title: 'Shakes & Vegan Shakes',
        items: [
          { id: 'mamas-shakes', name: 'Mama’s Shakes', price: '85:-', description: 'Mjölk, Avocado, Dadlar,Ice.', tags: ['alkoholfri'] },
          { id: 'papas-shakes', name: 'Papa’s Shakes', price: '85:-', description: 'Mjölk, Strawberry,Banana, Ice.', tags: ['alkoholfri'] },
          { id: 'farmors-shakes', name: 'Farmor’s Shakes', price: '85:-', description: 'Mjölk, Päron,Banana,Dadlar,Ice.', tags: ['alkoholfri'] },
          {
            id: 'salt-avo-shakes',
            name: 'The Salt Avo Shakes (Vegan)',
            price: '89:-',
            description: 'Cashew Coconut Drink, Oat-Coconut Drink,Avocado, date, Ice.',
            tags: ['vegansk', 'alkoholfri'],
          },
          {
            id: 'salt-virgin-shakes',
            name: 'The Salt Virgin Shakes (Vegan)',
            price: '89:-',
            description: 'Choco Almond Drink, Coconut Milk,Banana, Avocado,Date,Raw Cacao,Ice.',
            tags: ['vegansk', 'alkoholfri'],
          },
        ],
      },
      {
        id: 'kaffe-te-lask',
        title: 'Kaffe / Te & Läsk',
        items: [
          { id: 'bryggkaffe', name: 'Bryggkaffe', price: '29:-', tags: ['alkoholfri'] },
          {
            id: 'masala-kaffe',
            name: 'Masala Kaffe',
            price: '45:-',
            description: 'Kaffe smaksatt kardemumma,kanel, nejlika, lagerblad och honung.',
            tags: ['alkoholfri'],
          },
          {
            id: 'te',
            name: 'Te',
            price: '29:-',
            description: 'Välj mellan Black te, Green te, Färsk mynta och ingefära te.',
            tags: ['alkoholfri'],
          },
          {
            id: 'masala-chai',
            name: 'Masala Chai',
            price: '45:-',
            description: 'Te smaksatt med kardemumma, nejlika, kanel, lagerblad och honung.',
            tags: ['alkoholfri'],
          },
          { id: 'coca-cola', name: 'Coca cola', price: '33:-', tags: ['alkoholfri'] },
          { id: 'coca-cola-zero', name: 'Coca cola zero', price: '33:-', tags: ['alkoholfri'] },
          { id: 'fanta', name: 'Fanta', price: '33:-', tags: ['alkoholfri'] },
          { id: 'sprite', name: 'Sprite', price: '33:-', tags: ['alkoholfri'] },
          { id: 'mineralvatten', name: 'Mineralvatten', price: '33:-', tags: ['alkoholfri'] },
        ],
      },
      {
        id: 'ol',
        title: 'ÖL',
        items: [
          { id: 'perlenbacher', name: 'Perlenbacher (GULD Lager) 3,5% 50cl', price: '49:-' },
          { id: 'mariestads', name: 'Mariestads 3.5%50cl', price: '49:-' },
          { id: 'norrlands-ljus', name: 'Norrlands Lius 3.5% 33cl', price: '39:-' },
          { id: 'crona-extra', name: 'Crona Extra 3.20% 33cl', price: '39:-' },
          { id: 'taroparamen', name: 'taroparamen 3.5% 33cl', price: '39:-' },
          { id: 'brooklyn-lager', name: 'Brooklyn Lager 3.5% 33cl', price: '39:-' },
          { id: 'grangesberg-lattol', name: 'Grängesberg lättöl 2,1% 33cl', price: '49:-' },
          { id: 'carnegie-porter', name: 'Porter 3,5% 50cl Carnegie', price: '49:-' },
          { id: 'peoples-bulldog', name: "People's BullDog IPa 3.5% 33cl", price: '49:-' },
          { id: 'osterlen-apa', name: 'Österlen ÄPA 3,5% 330ml', price: '49:-' },
        ],
      },
      {
        id: 'alcohol-free-ol-vin',
        title: 'Alcohol Free Öl & Alcohol Free Vin',
        items: [
          { id: 'af-staroparamen', name: 'Staroparamen 33cl', price: '39:-', tags: ['alkoholfri'] },
          { id: 'af-carlsberg', name: 'Carlsberg 33cl', price: '39:-', tags: ['alkoholfri'] },
          { id: 'af-erdinger', name: 'Erdinger', price: '39:-', tags: ['alkoholfri'] },
          { id: 'af-stella-artois', name: 'Stella Artois', price: '39:-', tags: ['alkoholfri'] },
          { id: 'af-campo-viejo', name: 'Campo Viejo Sparkling 0%', price: '49:-', tags: ['alkoholfri'] },
          { id: 'af-vitt-vin', name: 'Vitt Vin-Riesling 0%', price: '39:-', tags: ['alkoholfri'] },
          { id: 'af-rose-vin', name: 'Rose Vin 0%', price: '39:-', tags: ['alkoholfri'] },
        ],
      },
    ],
  },
];

export const LUNCH_INFO = {
  hours: 'Serveras vardagar mellan 11:00-14:30',
  included: 'Sallad, Basmatiris,saft och Kaffe ingår',
  addons: [
    { name: 'Naan bröd', price: '20:-' },
    { name: 'Garlic Naan', price: '25:-' },
    { name: 'Läsk', price: '20:-' },
  ],
};

export const LUNCH_DAYS: LunchDayMenu[] = [
  {
    id: 'mandag',
    day: 'Måndag',
    dishes: [
      {
        id: 'mon-1',
        name: '1. Chicken Karai (Mellan/Stark)',
        price: '115:-',
        description:
          'Klassisk rätt tillagad med paprika,lök,grön chili, ingefära, tomat, färsk koriander och kryddig karaisås. Serveras i en speciell järnform.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'mon-2',
        name: '2. Lamm Sambal(mellan/stark)',
        price: '125:-',
        description:
          'Tillagad med lammstek, vitlök, ingefära, färsk koriander, Sambalkryddblandning i en curry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'mon-3',
        name: '3. Beef Madrasi(mellan/stark)',
        price: '115:-',
        description:
          'Tillagad med Beef, vitlök, ingefära, färsk koriander,grön chili, Madraskryddblandning i encurry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'mon-4',
        name: '4. Mix Vegetable Curry(Mellan/ Stark)',
        price: '109:-',
        description: 'Grönsaker, paprika,lök,grön chili, ingefära, tomat, färsk koriander och en currysås.',
        tags: ['vegetarisk', 'mellan', 'stark'],
      },
      {
        id: 'mon-5',
        name: '5. Chicken Tikka Butter Masala(mild)',
        price: '119:-',
        description:
          'Tandoorimarinerad Grillad Tillagad i en krämig sås baserad på cashewnötter,mandel,pistage, honung, grädde, tamatbaserad currysås.',
        tags: ['mild'],
      },
      {
        id: 'mon-6',
        name: '6. Chicken Korma (mild)',
        price: '119:-',
        description: 'En mild kokosbaserad, krämig och nötig sås som smaksätts med honung, russin,cashew,pistage.',
        tags: ['mild'],
      },
      {
        id: 'mon-7',
        name: '7. Palak Panir(mild/mellan)',
        price: '119:-',
        description: 'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås.',
        tags: ['vegetarisk', 'mild', 'mellan'],
      },
      {
        id: 'mon-8',
        name: '8. Chicken Tikka Sizlar(mild)',
        price: '125:-',
        description: 'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås.',
        tags: ['mild'],
      },
    ],
  },
  {
    id: 'tisdag',
    day: 'Tisdag',
    dishes: [
      {
        id: 'tue-1',
        name: '1. Chicken Sambal(mellan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med kycklingfilé, vitlök, ingefära, färsk koriander, Sambalkryddblandning i en curry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'tue-2',
        name: '2. Lamm Spenat(mellan/stark)',
        price: '125:-',
        description: 'Tillagad med lammstek, bladspenat, tomater, ingefära, vitlök,lök, och två olika currysås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'tue-3',
        name: '3. Beef Kashmiri Masala(melan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med Beef, vitlök, ingefära, färsk koriander,grön chili kasmirkryddblandning i encurry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'tue-4',
        name: '4. Dal Makhni(mellan/stark)',
        price: '109:-',
        description:
          'Olika sorters linser tillagad med vitlök, lök, ingefära, tomat, färsk koriander och två olika currysås.',
        tags: ['vegetarisk', 'mellan', 'stark'],
      },
      {
        id: 'tue-5',
        name: '5. Chicken Tikka Butter Masala(mild)',
        price: '119:-',
        description:
          'Tandoorimarinerad Grillad Tillagad i en krämig sås baserad på cashewnötter,mandel,pistage, honung, grädde, tamatbaserad currysås.',
        tags: ['mild'],
      },
      {
        id: 'tue-6',
        name: '6. Chicken Korma (mild)',
        price: '119:-',
        description:
          'En mild kokosbaserad, krämig och nötig sås som smaksätts med honung, russin,cashew,pistage, mandel och kockens kryddblandning.',
        tags: ['mild'],
      },
      {
        id: 'tue-7',
        name: '7. Palak Panir(mild/mellan)',
        price: '119:-',
        description: 'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås och kockens kryddblandning.',
        tags: ['vegetarisk', 'mild', 'mellan'],
      },
      {
        id: 'tue-8',
        name: '8. Chicken Tikka Sizlar(mild)',
        price: '125:-',
        description: 'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås.',
        tags: ['mild'],
      },
    ],
  },
  {
    id: 'onsdag',
    day: 'Onsdag',
    dishes: [
      {
        id: 'wed-1',
        name: '1. Chicken Madrasi(mellan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med kycklingfilé, vitlök, ingefära, färsk koriander,grön chili,Madraskryddblandning en curry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'wed-2',
        name: '2. Lamm Sambal(mellan/stark)',
        price: '125:-',
        description:
          'Traditional rätt tillagad med lammstek, vitlök, ingefära, färsk koriander, Sambalkryddblandning en curry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'wed-3',
        name: '3. Beef Dopiaza(mellan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med beef, lök, grön chili, färska tomater, färska koriander, ingefära, och blandning två olika currysås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'wed-4',
        name: '4. Tarka Dal(mellan)',
        price: '109:-',
        description:
          'Linsgryta gjord på gula linser, lök, vitlök, grön chili, färsk koriander, husets kryddblandning och torkad chili.',
        tags: ['vegetarisk', 'mellan'],
      },
      {
        id: 'wed-5',
        name: '5. Chicken Tikka Butter Masala(mild)',
        price: '119:-',
        description:
          'Tandoorimarinerad Grillad Tillagad i en krämig sås baserad på cashewnötter,mandel,pistage, honung, grädde, tamatbaserad currysås.',
        tags: ['mild'],
      },
      {
        id: 'wed-6',
        name: '6. Chicken Korma (mild)',
        price: '119:-',
        description:
          'En mild kokosbaserad, krämig och nötig sås som smaksätts med honung, russin,cashew,pistage, mandel och kockens kryddblandning.',
        tags: ['mild'],
      },
      {
        id: 'wed-7',
        name: '7. Palak Panir(mild/mellan)',
        price: '119:-',
        description: 'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås och kockens kryddblandning.',
        tags: ['vegetarisk', 'mild', 'mellan'],
      },
      {
        id: 'wed-8',
        name: '8. Chicken Tikka Sizlar(mild)',
        price: '125:-',
        description: 'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås.',
        tags: ['mild'],
      },
    ],
  },
  {
    id: 'torsdag',
    day: 'Torsdag',
    dishes: [
      {
        id: 'thu-1',
        name: '1. Chicken Curry(mild)',
        price: '115:-',
        description: 'Kycklingfilé tillagas med lök, ingefära, vitlök och currykryddblandning i en curry och tomatsås.',
        tags: ['mild'],
      },
      {
        id: 'thu-2',
        name: '2. Lamm Madrasi(mellan/stark)',
        price: '125:-',
        description:
          'Traditional rätt tillagad med lammstek, vitlök, ingefära, färsk koriander,grön chili, Madraskryddblandning i en mustig curry och tomatsås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'thu-3',
        name: '3. Beef Sambal(mellan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med beefstek, vitlök, ingefära, färsk koriander, Sambalkryddblandning en curry och tomatsås',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'thu-4',
        name: '4. Saag Dal(mellan)',
        price: '109:-',
        description: 'Färsk spenat och kikärtor tillagas med tomat,lök, vitlök, grön chili i currysås.',
        tags: ['vegetarisk', 'mellan'],
      },
      {
        id: 'thu-5',
        name: '5. Chicken Tikka Butter Masala(mild)',
        price: '119:-',
        description:
          'Tandoorimarinerad Grillad Tillagad i en krämig sås baserad på cashewnötter,mandel,pistage, honung, grädde, tamatbaserad currysås.',
        tags: ['mild'],
      },
      {
        id: 'thu-6',
        name: '6. Chicken Korma (mild)',
        price: '119:-',
        description:
          'En mild kokosbaserad, krämig och nötig sås som smaksätts med honung, russin,cashew,pistage, mandel och kockens kryddblandning.',
        tags: ['mild'],
      },
      {
        id: 'thu-7',
        name: '7. Palak Panir(mild/mellan)',
        price: '119:-',
        description: 'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås och kockens kryddblandning.',
        tags: ['vegetarisk', 'mild', 'mellan'],
      },
      {
        id: 'thu-8',
        name: '8. Chicken Tikka Sizlar(mild)',
        price: '125:-',
        description: 'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås.',
        tags: ['mild'],
      },
    ],
  },
  {
    id: 'fredag',
    day: 'Fredag',
    dishes: [
      {
        id: 'fri-1',
        name: '1. Chiken Spenat(mellan)',
        price: '115:-',
        description: 'Kycklingfilé tillagad med bladspenat, tomater, ingefära, vitlök,lök, och två olika currysås.',
        tags: ['mellan'],
      },
      {
        id: 'fri-2',
        name: '2. Lamm Kashmiri Masala(mellan/stark)',
        price: '125:-',
        description:
          'Traditional rätt tillagad med lammstek, vitlök, ingefära, färsk koriander,grön chili kasmirkryddblandning i en curry och tomatsås',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'fri-3',
        name: '3. Beef Bhuna(Mellan/stark)',
        price: '115:-',
        description:
          'Traditional rätt tillagad med beef, lök, grön chili, färska tomater, färska koriander, ingefära, och blandning två olika currysås.',
        tags: ['mellan', 'stark'],
      },
      {
        id: 'fri-4',
        name: '4. Dal Makhni(mellan)',
        price: '109:-',
        description: 'Olika sorters linser tillagad med vitlök, lök, ingefära, tomat, färsk koriander i två olika currysås.',
        tags: ['vegetarisk', 'mellan'],
      },
      {
        id: 'fri-5',
        name: '5. Chicken Tikka Butter Masala(mild)',
        price: '119:-',
        description:
          'Tandoorimarinerad Grillad Tillagad i en krämig sås baserad på cashewnötter,mandel,pistage, honung, grädde, tamatbaserad currysås.',
        tags: ['mild'],
      },
      {
        id: 'fri-6',
        name: '6. Chicken Korma (mild)',
        price: '119:-',
        description:
          'En mild kokosbaserad, krämig och nötig sås som smaksätts med honung, russin,cashew,pistage, mandel och kockens kryddblandning.',
        tags: ['mild'],
      },
      {
        id: 'fri-7',
        name: '7. Palak Panir(mild/mellan)',
        price: '119:-',
        description: 'Färsk spenat tillagad med vår hemgjorda färskost i två olika currysås och kockens kryddblandning.',
        tags: ['vegetarisk', 'mild', 'mellan'],
      },
      {
        id: 'fri-8',
        name: '8. Chicken Tikka Sizlar(mild)',
        price: '125:-',
        description: 'Grillade kycklingfilébitar serveras med säsongens stekta grönsaker och tikka masala sås.',
        tags: ['mild'],
      },
    ],
  },
];
