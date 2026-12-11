export type BrewCategory = 'all' | 'filter' | 'espresso' | 'drip';

export interface CoffeeLot {
  id: string;
  batchCode: string;
  name: string;
  origin: string;
  region: string;
  category: Exclude<BrewCategory, 'all'>;
  categoryLabel: string;
  process: string;
  altitude: string;
  scaScore: string;
  weightLabel: string;
  priceRub: number;
  notes: string[];
  description: string;
  profile: {
    acidity: number; // 1..5
    sweetness: number; // 1..5
    body: number; // 1..5
  };
  pouchColor: string;
  accentColor: string;
  roastCurvePath: string;
  remainingPacks: number;
}

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'ethiopia-guji',
    batchCode: 'LOT 048',
    name: 'Эфиопия Гуджи Анасора',
    origin: 'Эфиопия',
    region: 'Гуджи, станция Анасора',
    category: 'filter',
    categoryLabel: 'Фильтр',
    process: 'Мытая',
    altitude: '2 150 м',
    scaScore: '87.25',
    weightLabel: '250 г',
    priceRub: 890,
    notes: ['Бергамот', 'Белый персик', 'Жасмин'],
    description:
      'Чистая цветочная чашка с шёлковым телом и долгим персиковым послевкусием. Отлично раскрывается в воронке V60 и капельной кофеварке.',
    profile: { acidity: 4, sweetness: 5, body: 2 },
    pouchColor: '#223027',
    accentColor: '#4A5D4E',
    roastCurvePath: 'M 4 38 C 22 36, 36 22, 62 15 C 86 9, 108 7, 136 5',
    remainingPacks: 14,
  },
  {
    id: 'colombia-huila',
    batchCode: 'LOT 049',
    name: 'Колумбия Уила Эль Параисо',
    origin: 'Колумбия',
    region: 'Уила, 1 850 м',
    category: 'filter',
    categoryLabel: 'Фильтр',
    process: 'Анаэробная',
    altitude: '1 850 м',
    scaScore: '88.00',
    weightLabel: '250 г',
    priceRub: 1050,
    notes: ['Маракуйя', 'Спелая клубника', 'Тростниковый сахар'],
    description:
      'Яркий тропический микролот с плотной ягодной сладостью. Хорош в аэропрессе, кемексе и в холодном заваривании со льдом.',
    profile: { acidity: 5, sweetness: 5, body: 3 },
    pouchColor: '#8E3E22',
    accentColor: '#C2592A',
    roastCurvePath: 'M 4 38 C 20 35, 38 19, 66 13 C 92 8, 114 6, 136 4',
    remainingPacks: 9,
  },
  {
    id: 'kenya-nyeri',
    batchCode: 'LOT 051',
    name: 'Кения Ньери Киаманда',
    origin: 'Кения',
    region: 'Ньери, склон горы Кения',
    category: 'filter',
    categoryLabel: 'Фильтр',
    process: 'Мытая',
    altitude: '1 900 м',
    scaScore: '87.50',
    weightLabel: '250 г',
    priceRub: 960,
    notes: ['Чёрная смородина', 'Красный грейпфрут', 'Каркаде'],
    description:
      'Сочная, хрустящая кислотность спелых ягод и аккуратная цитрусовая свежесть. Выбор для тех, кто любит выразительный фильтр.',
    profile: { acidity: 5, sweetness: 4, body: 3 },
    pouchColor: '#3C2721',
    accentColor: '#A3461D',
    roastCurvePath: 'M 4 38 C 24 35, 42 20, 68 14 C 94 9, 114 7, 136 5',
    remainingPacks: 11,
  },
  {
    id: 'brazil-mogiana',
    batchCode: 'LOT 044',
    name: 'Бразилия Можиана Серрадо',
    origin: 'Бразилия',
    region: 'Можиана, ферма Санта-Лусия',
    category: 'espresso',
    categoryLabel: 'Эспрессо',
    process: 'Натуральная',
    altitude: '1 150 м',
    scaScore: '84.75',
    weightLabel: '250 г',
    priceRub: 740,
    notes: ['Жареный фундук', 'Молочный шоколад', 'Карамель'],
    description:
      'Понятная, сладкая база на каждый день без резкой кислинки и жжёной горечи. Держит баланс в эспрессо, капучино и гейзерной кофеварке.',
    profile: { acidity: 2, sweetness: 4, body: 5 },
    pouchColor: '#231914',
    accentColor: '#8B5A3C',
    roastCurvePath: 'M 4 38 C 24 34, 44 22, 74 12 C 98 6, 118 4, 136 3',
    remainingPacks: 26,
  },
  {
    id: 'guatemala-antigua',
    batchCode: 'LOT 046',
    name: 'Гватемала Антигуа Флорес',
    origin: 'Гватемала',
    region: 'Антигуа, вулканические почвы',
    category: 'espresso',
    categoryLabel: 'Эспрессо',
    process: 'Мытая',
    altitude: '1 550 м',
    scaScore: '86.00',
    weightLabel: '250 г',
    priceRub: 820,
    notes: ['Тёмный шоколад', 'Печёное яблоко', 'Миндаль'],
    description:
      'Бархатистый эспрессо с карамельной сладостью и тонкой фруктовой искрой. Прекрасно ведёт себя в домашнем рожке и автоматических кофемашинах.',
    profile: { acidity: 3, sweetness: 4, body: 4 },
    pouchColor: '#2F261F',
    accentColor: '#C2592A',
    roastCurvePath: 'M 4 38 C 26 34, 48 21, 76 12 C 102 6, 120 5, 136 3',
    remainingPacks: 19,
  },
  {
    id: 'drip-morning-box',
    batchCode: 'DRIP 012',
    name: 'Набор дрипов «Утро в дороге»',
    origin: '3 страны',
    region: 'Эфиопия · Кения · Коста-Рика',
    category: 'drip',
    categoryLabel: 'Дрипы',
    process: 'Азотная фасовка',
    altitude: '1 700–2 150 м',
    scaScore: '86.80',
    weightLabel: '10 × 12 г',
    priceRub: 1190,
    notes: ['Ягоды', 'Слива', 'Цветочный мёд'],
    description:
      'Десять фильтр-пакетов со свежим помолом под газовым заполнением. Нужна только кружка и горячая вода — дома, в поезде или в офисе.',
    profile: { acidity: 4, sweetness: 4, body: 3 },
    pouchColor: '#3A4A3D',
    accentColor: '#4A5D4E',
    roastCurvePath: 'M 4 38 C 22 36, 40 22, 68 15 C 94 9, 114 7, 136 5',
    remainingPacks: 18,
  },
];

export const HERO_FEATURED_IDS = ['ethiopia-guji', 'colombia-huila', 'brazil-mogiana'] as const;

export type SubscriptionProfile = 'filter' | 'espresso' | 'mix';
export type SubscriptionWeight = 250 | 500 | 1000;
export type SubscriptionGrind = 'beans' | 'v60' | 'espresso' | 'turka';
export type SubscriptionFrequency = 'weekly' | 'biweekly' | 'monthly';

export interface SubscriptionConfig {
  profile: SubscriptionProfile;
  weight: SubscriptionWeight;
  grind: SubscriptionGrind;
  frequency: SubscriptionFrequency;
}

export const SUBSCRIPTION_PROFILES: Array<{
  id: SubscriptionProfile;
  title: string;
  subtitle: string;
  basePricePer250: number;
}> = [
  {
    id: 'filter',
    title: 'Фильтр',
    subtitle: 'Светлая обжарка, ягоды и цветы',
    basePricePer250: 920,
  },
  {
    id: 'espresso',
    title: 'Эспрессо',
    subtitle: 'Плотное тело, шоколад и орехи',
    basePricePer250: 790,
  },
  {
    id: 'mix',
    title: 'Микс 50/50',
    subtitle: 'Половина под фильтр, половина под рожок',
    basePricePer250: 860,
  },
];

export const SUBSCRIPTION_WEIGHTS: Array<{
  value: SubscriptionWeight;
  label: string;
  cups: number;
  multiplier: number;
}> = [
  { value: 250, label: '250 г', cups: 15, multiplier: 1 },
  { value: 500, label: '500 г', cups: 30, multiplier: 1.92 },
  { value: 1000, label: '1 кг', cups: 60, multiplier: 3.65 },
];

export const SUBSCRIPTION_GRINDS: Array<{ id: SubscriptionGrind; label: string }> = [
  { id: 'beans', label: 'В зёрнах' },
  { id: 'v60', label: 'Под воронку / фильтр' },
  { id: 'espresso', label: 'Под эспрессо / гейзер' },
  { id: 'turka', label: 'Под турку' },
];

export const SUBSCRIPTION_FREQUENCIES: Array<{
  id: SubscriptionFrequency;
  label: string;
  perMonth: number;
  badge?: string;
}> = [
  { id: 'weekly', label: 'Раз в неделю', perMonth: 4 },
  { id: 'biweekly', label: 'Раз в 2 недели', perMonth: 2, badge: 'Популярно' },
  { id: 'monthly', label: 'Раз в месяц', perMonth: 1 },
];

export function calculateSubscription(config: SubscriptionConfig) {
  const profileObj =
    SUBSCRIPTION_PROFILES.find((p) => p.id === config.profile) ?? SUBSCRIPTION_PROFILES[0];
  const weightObj =
    SUBSCRIPTION_WEIGHTS.find((w) => w.value === config.weight) ?? SUBSCRIPTION_WEIGHTS[1];
  const freqObj =
    SUBSCRIPTION_FREQUENCIES.find((f) => f.id === config.frequency) ?? SUBSCRIPTION_FREQUENCIES[1];

  const regularPrice = Math.round((profileObj.basePricePer250 * weightObj.multiplier) / 10) * 10;
  const discountedPrice = Math.round((regularPrice * 0.85) / 10) * 10;
  const savingsPerDelivery = regularPrice - discountedPrice;
  const pricePerCup = Math.round(discountedPrice / weightObj.cups);
  const monthlySavings = savingsPerDelivery * freqObj.perMonth;
  const freeShipping = config.weight >= 500;

  return {
    regularPrice,
    discountedPrice,
    savingsPerDelivery,
    pricePerCup,
    monthlySavings,
    cups: weightObj.cups,
    freeShipping,
    profileLabel: profileObj.title,
    weightLabel: weightObj.label,
    frequencyLabel: freqObj.label,
    grindLabel:
      SUBSCRIPTION_GRINDS.find((g) => g.id === config.grind)?.label ?? SUBSCRIPTION_GRINDS[0].label,
  };
}

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}

export function getNextRoastInfo(): { dayLabel: string; shortDate: string } {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 2=Tue, 5=Fri
  const daysToTue = (2 - day + 7) % 7;
  const daysToFri = (5 - day + 7) % 7;

  let offset = Math.min(daysToTue, daysToFri);
  if (offset === 0 && now.getHours() >= 12) {
    offset = day === 2 ? 3 : 4;
  }

  const target = new Date(now);
  target.setDate(now.getDate() + offset);

  const weekdayName = target.getDay() === 2 ? 'вторник' : 'пятница';
  const months = [
    'янв',
    'фев',
    'мар',
    'апр',
    'мая',
    'июн',
    'июл',
    'авг',
    'сен',
    'окт',
    'ноя',
    'дек',
  ];
  const shortDate = `${target.getDate()} ${months[target.getMonth()]}`;

  return {
    dayLabel: offset === 0 ? 'сегодня' : weekdayName,
    shortDate,
  };
}

export const ROASTERY_ADVANTAGES = [
  {
    id: 'roaster',
    index: '01',
    title: 'Обжарка на Giesen W15A',
    text: 'Ведём каждую партию по температурной кривой и проверяем цвет зерна спектрофотометром — вкус не скачет от пачки к пачке.',
  },
  {
    id: 'harvest',
    index: '02',
    title: 'Только свежий урожай',
    text: 'Закупаем микролоты текущего сезона с оценкой от 85 баллов. Зелёное зерно хранится в климат-камере и не залеживается на складе.',
  },
  {
    id: 'dispatch',
    index: '03',
    title: 'Отправка в течение 24 часов',
    text: 'Жарим по вторникам и пятницам, даём зерну остыть и сразу передаём в доставку в герметичных пачках с дегазационным клапаном.',
  },
  {
    id: 'recipe',
    index: '04',
    title: 'Карточка рецепта в посылке',
    text: 'К каждому лоту прикладываем понятную шпаргалку: размер помола, температуру воды и граммовку для воронки, турки или рожка.',
  },
] as const;
