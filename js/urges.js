// Notfallpläne für Dränge: jede schlechte Angewohnheit bekommt ihren eigenen Plan
const PLANS = {
  porn: {
    minutes: 10,
    title: 'Halte 10 Minuten durch.',
    intro: 'Ein Drang ist eine Welle. Sie steigt, erreicht ihren Höhepunkt und geht vorbei, wenn du nicht mitschwimmst.',
    steps: [
      'Steh auf und verlass den Raum, in dem es sonst passiert',
      'Handy in ein anderes Zimmer oder Bildschirm aus',
      '20 Liegestütze oder kaltes Wasser ins Gesicht',
      'Licht an, Tür auf, geh zu anderen Leuten',
      'Mach die Drang-Killer-Atmung',
    ],
    breath: 'urge',
    done: 'Drang überstanden',
    toast: 'Stark. Genau so baut man Disziplin.',
  },
  sugar: {
    minutes: 10,
    title: 'Lust auf Süßes? Gib ihr 10 Minuten.',
    intro: 'Heißhunger auf Süßes kommt oft von Durst, Müdigkeit oder zu wenig Essen. Nach ein paar Minuten ist er meistens schwächer.',
    steps: [
      'Trink ein großes Glas Wasser',
      'Hast du heute richtig gegessen? Wenn nicht, iss etwas Echtes: Obst, Joghurt oder ein Brot',
      'Putz dir die Zähne oder kau einen zuckerfreien Kaugummi',
      'Geh raus aus der Küche und mach 10 Minuten etwas anderes',
      'Hast du danach noch Lust: eine kleine Portion, bewusst gegessen, nicht die ganze Packung',
    ],
    breath: 'calm',
    done: 'Lust ist weg',
    toast: 'Gut gemacht. Du entscheidest, nicht der Zucker.',
  },
  junk: {
    minutes: 10,
    title: 'Lust auf Junkfood? Erst 10 Minuten.',
    intro: 'Die Lust auf Fast Food ist oft Hunger plus Bequemlichkeit. Mit einem Plan wird sie schnell kleiner.',
    steps: [
      'Trink ein großes Glas Wasser',
      'Schließ die Liefer-App und leg das Handy weg',
      'Frag dich ehrlich: Hunger oder Langeweile?',
      'Bei Hunger iss etwas Richtiges, das schnell geht: Brot mit Ei, Nudeln, Reis oder Joghurt',
      'Isst du doch Fast Food: am Tisch, ohne Handy und ohne schlechtes Gewissen',
    ],
    breath: 'calm',
    done: 'Lust ist weg',
    toast: 'Stark. Dein Körper merkt sich das.',
  },
  scroll: {
    minutes: 10,
    title: 'Weg vom Bildschirm. 10 Minuten.',
    intro: 'Scrollen fühlt sich nach Pause an, macht aber oft müder. Am stärksten zieht es in den ersten Minuten.',
    steps: [
      'Leg das Handy mit dem Bildschirm nach unten außer Reichweite',
      'Frag dich: Was will ich gerade eigentlich vermeiden?',
      'Mach etwas mit den Händen: aufräumen, zeichnen oder Liegestütze',
      'Brauchst du das Handy wirklich: nur für diese eine Sache, dann wieder weg',
      'Abends: Handy zum Laden in ein anderes Zimmer',
    ],
    breath: 'box',
    done: 'Ich hab widerstanden',
    toast: 'Stark. Die Zeit gehört wieder dir.',
  },
  gaming: {
    minutes: 10,
    title: 'Noch eine Runde? Erst 10 Minuten Pause.',
    intro: '„Nur noch eine Runde“ ist fast nie nur eine. Eine echte Pause bricht den Sog.',
    steps: [
      'Schau auf die Uhr: Wie viel Schlaf bleibt dir noch?',
      'Speichern und Konsole oder PC ganz ausschalten, nicht nur Standby',
      'Steh auf, trink etwas und streck dich',
      'Leg Controller oder Maus in ein anderes Zimmer',
      'Ist es schon spät: Zähne putzen und ab ins Bett',
    ],
    breath: 'box',
    done: 'Ich hab aufgehört',
    toast: 'Stark. Morgen bist du ausgeschlafen und das Spiel ist immer noch da.',
  },
  energy: {
    minutes: 10,
    title: 'Lust auf einen Energy? Erst 10 Minuten.',
    intro: 'Ein Energy gibt dir Energie auf Pump. Danach kommt das Tief, und nachts schläfst du schlechter.',
    steps: [
      'Trink ein großes Glas Wasser',
      'Bist du müde? Geh 10 Minuten an die frische Luft',
      'Iss etwas mit Eiweiß, zum Beispiel Joghurt, Nüsse oder ein Brot mit Käse',
      'Nach 14 Uhr gar kein Koffein mehr, dein Schlaf dankt es dir',
      'Zu wenig geschlafen: heute früher ins Bett statt Dose',
    ],
    breath: 'calm',
    done: 'Lust ist weg',
    toast: 'Gut gemacht. Echte Energie kommt aus Schlaf, nicht aus der Dose.',
  },
  nicotine: {
    minutes: 5,
    title: 'Das Verlangen geht vorbei. Halte 5 Minuten durch.',
    intro: 'Das Verlangen nach Nikotin wird meist nach wenigen Minuten schwächer. Jede Welle, die du überstehst, macht die nächste kleiner.',
    steps: [
      'Warte und lass die Zeit laufen',
      'Atme langsam und tief, die Atmung unten hilft',
      'Trink ein Glas Wasser',
      'Beschäftige Hände und Mund: Kaugummi, Stift oder ein Apfel',
      'Geh weg von Leuten und Orten, wo gerade gedampft oder geraucht wird',
    ],
    help: 'Kostenlose Hilfe beim Aufhören: Rauchfrei-Telefon 0800 8 31 31 31',
    breath: 'urge',
    done: 'Verlangen ist weg',
    toast: 'Stark. Jede überstandene Welle macht die nächste kleiner.',
  },
  procrastinate: {
    minutes: 10,
    title: 'Fang einfach 10 Minuten an.',
    intro: 'Aufschieben ist meistens kein Faulsein, sondern ein unangenehmes Gefühl. Sobald du angefangen hast, wird es leichter.',
    steps: [
      'Schreib den allerersten kleinen Schritt auf, zum Beispiel „Heft aufschlagen“',
      'Handy in ein anderes Zimmer',
      'Mach nur diesen einen Schritt, die Zeit läuft',
      'Nach 10 Minuten darfst du aufhören, wenn du willst',
      'Meistens machst du dann einfach weiter',
    ],
    breath: 'box',
    done: 'Ich hab angefangen',
    toast: 'Angefangen ist das Schwerste. Respekt.',
  },
  generic: {
    minutes: 10,
    title: 'Halte 10 Minuten durch.',
    intro: 'Ein Drang ist eine Welle. Sie geht vorbei, wenn du nicht mitschwimmst.',
    steps: [
      'Steh auf und wechsle den Ort',
      'Trink ein Glas Wasser',
      'Mach 2 Minuten etwas mit dem Körper: Liegestütze, Kniebeugen oder kurz raus',
      'Schreib auf, was den Drang gerade ausgelöst hat',
      'Atme ruhig, die Atmung unten hilft',
    ],
    breath: 'urge',
    done: 'Drang überstanden',
    toast: 'Stark. Genau so baut man Disziplin.',
  },
};

const BREATH_NAMES = { urge: 'Drang-Killer-Atmung', calm: 'Ruhe-Atmung', box: 'Box-Atmung' };

// Reihenfolge ist wichtig: Die erste passende Gruppe gewinnt
const MATCH = [
  ['porn', ['porn', 'goon', 'masturb', 'wichs', 'sexvideo']],
  ['nicotine', ['vape', 'vapen', 'dampf', 'rauch', 'zigarett', 'nikotin', 'snus', 'shisha', 'e-zig']],
  ['energy', ['energy', 'koffein', 'kaffee', 'red bull', 'monster']],
  ['sugar', ['süß', 'zucker', 'schoko', 'nasch', 'candy', 'gummibär', 'kekse', 'süßigkeit']],
  ['junk', ['junk', 'fast food', 'fastfood', 'döner', 'burger', 'pizza', 'pommes', 'lieferando', 'mcdonald']],
  ['gaming', ['zock', 'gaming', 'game', 'konsole', 'playstation', 'fortnite']],
  ['scroll', ['scroll', 'tiktok', 'insta', 'social media', 'handy', 'youtube', 'reels', 'snapchat', 'bildschirm']],
  ['procrastinate', ['prokrast', 'aufschieb', 'aufgeschoben', 'faul']],
];

export function urgeKind(text) {
  const q = String(text || '').toLowerCase();
  const hit = MATCH.find(([, words]) => words.some((w) => q.includes(w)));
  return hit ? hit[0] : 'generic';
}

export function urgePlan(kind) {
  const plan = PLANS[kind] || PLANS.generic;
  return { ...plan, breathName: BREATH_NAMES[plan.breath] };
}

// Text für den Coach-Chat
export function urgeCoachText(kind) {
  const plan = urgePlan(kind);
  const steps = plan.steps.slice(0, 4).map((s, i) => `${i + 1}. ${s}.`).join('\n');
  return `${plan.intro}\n\nJetzt sofort:\n${steps}${plan.help ? `\n\n${plan.help}` : ''}`;
}
