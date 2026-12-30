export const RECIPES_STORAGE_KEY = 'cafezinho-receitas';
export const MAX_SAVED_RECIPES = 12;
export const MIN_CUPS = 1;
export const MAX_CUPS = 8;

export const DEFAULT_STATE = {
  method: 'prensa',
  cups: 4,
  intensity: 'medio',
  grain: 'arabica',
};

export const METHODS = [
  { id: 'coado', label: 'Coado', desc: 'Tradicional' },
  { id: 'prensa', label: 'Prensa', desc: 'Encorpado' },
  { id: 'v60', label: 'V60', desc: 'Especial' },
  { id: 'espresso', label: 'Espresso', desc: 'Intenso' },
  { id: 'coldbrew', label: 'Cold Brew', desc: 'Gelado' },
];

export const METHOD_SPECS = {
  coado: {
    waterPerCup: 100,
    gramsPerBase: 7,
    baseWater: 100,
    temp: '92–96°C',
    time: '3–4 min',
    grind: 'Média',
    grindDesc: 'Areia grossa',
  },
  prensa: {
    waterPerCup: 175,
    gramsPerBase: 7,
    baseWater: 90,
    temp: '92–96°C',
    time: '4 min',
    grind: 'Grossa',
    grindDesc: 'Sal grosso',
  },
  v60: {
    waterPerCup: 100,
    gramsPerBase: 6,
    baseWater: 100,
    temp: '92–96°C',
    time: '2:30–3 min',
    grind: 'Média-fina',
    grindDesc: 'Açúcar cristal',
  },
  espresso: {
    waterPerCup: 50,
    gramsPerBase: 8,
    baseWater: 50,
    temp: '90–92°C',
    time: '25–30 s',
    grind: 'Fina',
    grindDesc: 'Talco',
  },
  coldbrew: {
    waterPerCup: 100,
    gramsPerBase: 10,
    baseWater: 100,
    temp: 'Gelada',
    time: '12–18 h',
    grind: 'Extra-grossa',
    grindDesc: 'Grãos quebrados',
  },
};

export const METHOD_TIPS = {
  coado:
    'Não requente no micro-ondas! Aqueça em fogo baixo para preservar os voláteis e o aroma.',
  prensa: 'Pressione devagar. Se travar, a moagem está fina demais.',
  v60: 'Despeje em círculos, começando pelo centro. Bloom de 30s faz toda diferença.',
  espresso: 'Compacte uniforme. Se escorrer rápido demais, moa mais fino.',
  coldbrew: 'Coe duas vezes: peneira + filtro de papel. Fica sedoso e sem borra.',
};

export const INTENSITIES = [
  { id: 'suave', label: 'Suave', desc: '-20% pó', factor: 0.8 },
  { id: 'medio', label: 'Médio', desc: 'Padrão', factor: 1 },
  { id: 'forte', label: 'Forte', desc: '+25% pó', factor: 1.25 },
];

export const GRAINS = [
  { id: 'arabica', label: 'Arábica', desc: 'Suave' },
  { id: 'conilon', label: 'Conilon', desc: '30% + forte' },
  { id: 'blend', label: 'Blend', desc: 'Equilíbrio' },
];

export function calculateRecipe(method, cups, intensity) {
  const spec = METHOD_SPECS[method];
  const totalWater = cups * spec.waterPerCup;
  const baseGrams = (totalWater / spec.baseWater) * spec.gramsPerBase;
  const factor = intensity === 'suave' ? 0.8 : intensity === 'forte' ? 1.25 : 1;
  const grams = Math.round(baseGrams * factor * 10) / 10;
  const spoons = grams / 7;
  const spoonsText = spoons % 1 === 0 ? `${spoons}` : spoons.toFixed(1).replace('.', ',');

  return {
    totalWater,
    grams,
    spoons,
    spoonsText,
    ...spec,
  };
}

export function formatRecipeMessage({ recipeName, method, cups, intensity, grain, result }) {
  const methodLabel = METHODS.find((m) => m.id === method)?.label;
  const intensityLabel = intensity === 'suave' ? 'suave' : intensity === 'forte' ? 'forte' : 'médio';
  const grainLabel = grain === 'arabica' ? 'Arábica' : grain === 'conilon' ? 'Conilon' : 'Blend';

  return (
    `☕ *${recipeName.trim() || 'Meu Cafezinho Perfeito'}*\n\n` +
    `Método: ${methodLabel} • ${cups} xícara${cups > 1 ? 's' : ''} (${result.totalWater}ml)\n` +
    `Pó: ${result.grams}g (${result.spoonsText} colheres de sopa) • ${intensityLabel} • ${grainLabel}\n` +
    `Água: ${result.totalWater}ml a ${result.temp}\n` +
    `Tempo: ${result.time} • Moagem: ${result.grind} (${result.grindDesc})\n\n` +
    `Dica: ${METHOD_TIPS[method]}\n\n` +
    `Feito com a Calculadora do Cafezinho Perfeito`
  );
}
