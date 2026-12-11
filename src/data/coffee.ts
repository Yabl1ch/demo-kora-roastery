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
    acidity: number;
    sweetness: number;
    body: number;
  };
  remainingPacks: number;
}

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'ethiopia-guji',
    batchCode: '№ 048',
    name: 'Эфиопия Гуджи Анасора',
    origin: 'Эфиопия',
    region: 'Гуджи, станция мытой обработки Анасора',
    category: 'filter',
    categoryLabel: 'Фильтр',
    process: 'Мытая',
    altitude: '2 150 м',
    scaScore: '87.25',
    weightLabel: '250 г',
    priceRub: 890,
    notes: ['Бергамот', 'Белый персик', 'Жасмин'],
    description:
      'Прозрачная, почти чайная чашка без тяжести. На остывании персиковая сладость становится ярче, а в аромате остаётся свежий жасмин — именно такой кофе хочется заварить утром в керамической воронке.',
    profile: { acidity: 4, sweetness: 5, body: 2 },
    remainingPacks: 14,
  },
  {
    id: 'colombia-huila',
    batchCode: '№ 049',
    name: 'Колумбия Уила Эль Параисо',
    origin: 'Колумбия',
    region: 'Уила, семейная ферма на южном склоне',
    category: 'filter',
    categoryLabel: 'Фильтр',
    process: 'Анаэробная',
    altitude: '1 850 м',
    scaScore: '88.00',
    weightLabel: '250 г',
    priceRub: 1050,
    notes: ['Маракуйя', 'Спелая клубника', 'Тростниковый сахар'],
    description:
      'Плотный тропический микролот с длительной контролируемой ферментацией. Хорош и в классическом пуровере, и со льдом в тёплый день.',
    profile: { acidity: 5, sweetness: 5, body: 3 },
    remainingPacks: 9,
  },
  {
    id: 'kenya-nyeri',
    batchCode: '№ 051',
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
      'Хрустящая ягодная кислотность, за которую так ценят кенийские сорта SL28. Если любите выразительный фильтр с чистым сухим финишем — начинайте отсюда.',
    profile: { acidity: 5, sweetness: 4, body: 3 },
    remainingPacks: 11,
  },
  {
    id: 'brazil-mogiana',
    batchCode: '№ 044',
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
      'Спокойный кофе на каждый день без лишней кислинки и жжёной горечи. Легко настраивается в домашнем рожке, не теряется в капучино и предсказуемо ведёт себя в гейзере.',
    profile: { acidity: 2, sweetness: 4, body: 5 },
    remainingPacks: 26,
  },
  {
    id: 'guatemala-antigua',
    batchCode: '№ 046',
    name: 'Гватемала Антигуа Флорес',
    origin: 'Гватемала',
    region: 'Долина Антигуа, вулканические почвы',
    category: 'espresso',
    categoryLabel: 'Эспрессо',
    process: 'Мытая',
    altitude: '1 550 м',
    scaScore: '86.00',
    weightLabel: '250 г',
    priceRub: 820,
    notes: ['Тёмный шоколад', 'Печёное яблоко', 'Миндаль'],
    description:
      'Бархатистый эспрессо с карамельной основой и мягкой яблочной сладостью. Подходит и под автоматические кофемашины.',
    profile: { acidity: 3, sweetness: 4, body: 4 },
    remainingPacks: 19,
  },
  {
    id: 'drip-morning-box',
    batchCode: 'ДРИП 012',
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
    notes: ['Слива', 'Ягоды', 'Цветочный мёд'],
    description:
      'Десять фильтр-пакетов, смолотых и запаянных в день обжарки. Достаточно высокой кружки и горячей воды — в поезде, командировке или на кухне без весов.',
    profile: { acidity: 4, sweetness: 4, body: 3 },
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
    subtitle: 'Половина под воронку, половина под рожок',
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
  note: string;
}> = [
  { id: 'weekly', label: 'Раз в неделю', perMonth: 4, note: '4 отправки в месяц' },
  { id: 'biweekly', label: 'Раз в 2 недели', perMonth: 2, note: 'Оптимальный ритм' },
  { id: 'monthly', label: 'Раз в месяц', perMonth: 1, note: '1 отправка в месяц' },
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
  const day = now.getDay();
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

export const ROASTERY_NOTES = [
  {
    roman: 'I',
    title: 'Чугунный барабан Giesen W15A',
    subtitle: 'Точность кривой до 0,1 °C',
    text: 'Мы записываем профиль каждой обжарки и сверяем степень развития по колориметру. Когда вы заказываете любимый сорт повторно, в чашке оказывается тот же вкус — без случайных провалов в горечь.',
  },
  {
    roman: 'II',
    title: 'Только текущий урожай',
    subtitle: 'Хранение в прохладном складе',
    text: 'Зелёное зерно стареет быстрее, чем кажется. Закупаем небольшие лоты на сезон вперёд, а не держим мешки годами.',
  },
  {
    roman: 'III',
    title: 'Два обжарочных дня в неделю',
    subtitle: 'Вторник и пятница',
    text: 'Зерно остывает в лотке, сразу уходит в пачку с дегазационным клапаном и в течение суток передаётся курьеру. Пока посылка едет, кофе как раз успевает отдохнуть и подойти к пику аромата.',
  },
  {
    roman: 'IV',
    title: 'Рецепт внутри каждой посылки',
    subtitle: 'Без сложных терминов',
    text: 'Вкладываем простую печатную карточку: вес, помол, температура воды и время пролива именно под эту партию.',
  },
] as const;
