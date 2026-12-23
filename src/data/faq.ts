import type { Lang } from '../i18n/routes';

export type FaqItem = { q: string; a: string };

// Zichtbare Travel-FAQ en FAQPage JSON-LD. Schema-antwoorden zonder markdown-backticks.
export const travelFaq: Record<Lang, FaqItem[]> = {
  nl: [
    {
      q: 'Wat kost het om een offerte of boeking via Wabokkio Travel aan te vragen?',
      a: 'Niets extra\'s. Een aanvraag is vrijblijvend en Wabokkio Travel rekent geen servicefee. Onze vergoeding loopt via het hotel of onze professionele B2B-boekingspartners, zodat jij profiteert van persoonlijk advies en reisagenttarieven zonder opslag.',
    },
    {
      q: 'Hoe snel ontvang ik een reisvoorstel?',
      a: 'Binnen 5 werkdagen ontvang je van ons een persoonlijk voorstel met passende kamertypes, voorwaarden en prijzen. Heb je een spoedaanvraag voor een zakelijke trip of retreat? Vermeld dat in je bericht of bel +31 6 43779858.',
    },
    {
      q: 'Boekt Wabokkio Travel ook vluchten en transfers?',
      a: 'Nee, Wabokkio Travel bemiddelt uitsluitend in losse accommodaties zoals hotels, familieresorts, villa\'s en retreatlocaties. Wij verkopen geen pakketreizen met vlucht of transfer. Zo houd je zelf de vrijheid om je vlucht te kiezen, terwijl wij het verblijf en de kamerkeuze voor je regelen.',
    },
    {
      q: 'Waarom zou ik via een IATA-geregistreerd reisbureau (TIDS 96223061) boeken in plaats van zelf op een boekingssite?',
      a: 'Met onze IATA TIDS-registratie (96223061) hebben wij toegang tot professionele hotelkanalen zoals RateHawk en Expedia TAAP en directe contacten met resorts. Daarnaast controleren wij zelf kamerindelingen, kinderclubs, babybedjes en annuleringsvoorwaarden, waardoor je tijd bespaart en niet voor verrassingen komt te staan.',
    },
    {
      q: 'Kan ik bij Wabokkio Travel ook terecht voor executive travel of een zakelijke groepsreis?',
      a: 'Ja. Naast familieresorts op maat regelen wij zakelijke hotelverblijven voor founders en directieleden en zoeken wij geschikte locaties voor offsites en managementretreats, inclusief afstemming over vergaderruimtes en groepsvoorwaarden.',
    },
  ],
  en: [
    {
      q: 'What does it cost to request a quote or book through Wabokkio Travel?',
      a: 'There is no extra charge. Every quote request is free of obligation and Wabokkio Travel charges zero service fee. Our commission is paid by the hotel or our B2B booking partners, giving you personal advice and travel-agent rates with no markup.',
    },
    {
      q: 'How quickly will I receive a travel proposal?',
      a: 'You receive a tailored proposal within 5 working days, including suitable room categories, booking terms, and rates. For urgent executive stays or retreats, mention your deadline in your email or call +31 6 43779858.',
    },
    {
      q: 'Does Wabokkio Travel book flights and airport transfers?',
      a: 'No. Wabokkio Travel acts strictly as an intermediary for standalone accommodation such as hotels, family resorts, villas, and retreat venues. We do not sell package holidays combining accommodation with flights or transfers, giving you full freedom to book your preferred transport separately.',
    },
    {
      q: 'Why book through an IATA-registered travel agency (TIDS 96223061) instead of a public booking site?',
      a: 'Our IATA TIDS registration (96223061) gives us access to professional B2B hotel channels including RateHawk and Expedia TAAP, alongside direct resort contacts. We also check room configurations, kids\' club age rules, cots, and cancellation terms in advance so you save hours of research and avoid surprises on arrival.',
    },
    {
      q: 'Does Wabokkio Travel handle executive stays and company retreats?',
      a: 'Yes. Alongside tailored family resorts, we arrange executive hotel stays for founders and directors and source venues for corporate offsites and leadership retreats, including group room blocks and meeting space enquiries.',
    },
  ],
};

export const travelFaqJsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: travelFaq[lang].map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
