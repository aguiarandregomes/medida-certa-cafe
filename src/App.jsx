import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bean,
  BookmarkPlus,
  Coffee,
  CupSoda,
  Droplets,
  Filter,
  Flame,
  Heart,
  Info,
  Share2,
  Snowflake,
  Sparkles,
  Thermometer,
  Timer,
  Trash2,
  Waves,
} from 'lucide-react';
import {
  DEFAULT_STATE,
  GRAINS,
  INTENSITIES,
  MAX_CUPS,
  MAX_SAVED_RECIPES,
  METHODS,
  METHOD_TIPS,
  MIN_CUPS,
  RECIPES_STORAGE_KEY,
  calculateRecipe,
  formatRecipeMessage,
} from './data/coffeeData.js';

const METHOD_ICONS = {
  coado: Filter,
  prensa: Coffee,
  v60: Waves,
  espresso: Flame,
  coldbrew: Snowflake,
};

function loadSavedRecipes() {
  try {
    const raw = localStorage.getItem(RECIPES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors (e.g., restricted environments)
  }
  return [];
}

export default function App() {
  const [method, setMethod] = useState(DEFAULT_STATE.method);
  const [cups, setCups] = useState(DEFAULT_STATE.cups);
  const [intensity, setIntensity] = useState(DEFAULT_STATE.intensity);
  const [grain, setGrain] = useState(DEFAULT_STATE.grain);
  const [recipeName, setRecipeName] = useState('');
  const [savedRecipes, setSavedRecipes] = useState(loadSavedRecipes);
  const [toast, setToast] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(savedRecipes));
    } catch {
      // Ignore storage write errors
    }
  }, [savedRecipes]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (duration) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(true);
    toastTimerRef.current = setTimeout(() => {
      setToast(false);
      toastTimerRef.current = null;
    }, duration);
  };

  const result = useMemo(
    () => calculateRecipe(method, cups, intensity),
    [method, cups, intensity]
  );

  const handleSaveRecipe = () => {
    const name =
      recipeName.trim() || `cafezinho ${method} ${new Date().toLocaleDateString('pt-BR')}`;
    const newRecipe = {
      id: Date.now().toString(),
      name,
      method,
      cups,
      intensity,
      grain,
      grams: result.grams,
      water: result.totalWater,
      createdAt: new Date().toISOString(),
    };
    setSavedRecipes((prev) => [newRecipe, ...prev].slice(0, MAX_SAVED_RECIPES));
    setRecipeName('');
    showToast(2500);
  };

  const handleDeleteRecipe = (id) => {
    setSavedRecipes((prev) => prev.filter((item) => item.id !== id));
  };

  const buildShareText = () =>
    formatRecipeMessage({
      recipeName,
      method,
      cups,
      intensity,
      grain,
      result,
    });

  const handleShareWhatsApp = () => {
    const text = buildShareText();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
  };

  const handleCopyRecipe = async () => {
    const text = buildShareText();
    try {
      await navigator.clipboard.writeText(text);
      showToast(2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#4A2C1D] antialiased selection:bg-[#D87D4A]/20 overflow-x-hidden">
      <div className="mx-auto w-full box-border px-4 py-6 sm:px-6 sm:py-10 max-w-[480px] lg:max-w-[980px]">
        <div className="relative overflow-hidden rounded-[28px] bg-white border border-[#E5D5C0] shadow-[0_12px_40px_-12px_rgba(74,44,29,0.18)]">
          <div
            className="absolute top-0 right-0 w-[100px] h-[100px] sm:w-[160px] sm:h-[160px] bg-[#D87D4A]/10 rounded-full pointer-events-none translate-x-1/4 -translate-y-1/4 sm:translate-x-1/3"
            aria-hidden
          />
          <div
            className="absolute bottom-0 left-0 w-[120px] h-[120px] sm:w-[180px] sm:h-[180px] bg-[#4A2C1D]/[0.05] rounded-full pointer-events-none -translate-x-1/6 translate-y-1/6 sm:-translate-x-1/4"
            aria-hidden
          />
          <div className="relative p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="w-[72px] h-[72px] min-h-[72px] rounded-[20px] bg-[#4A2C1D] text-[#FFF8E7] grid place-items-center shadow-lg shrink-0">
              <Coffee size={36} strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-[24px] sm:text-[34px] leading-[0.95] font-extrabold tracking-[-0.02em] text-[#4A2C1D]">
                Calculadora do Cafezinho Perfeito
              </h1>
              <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.4] text-[#4A2C1D] font-bold">
                Ajuste água, pó e tempo e nunca erre a medida
              </p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-[#E5D5C0] text-[#4A2C1D] text-[12px] font-extrabold tracking-wide shadow-sm">
                <Sparkles size={14} className="text-[#D87D4A]" /> FEITO PARA A COZINHA BRASILEIRA
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start overflow-visible">
          <div className="space-y-5 overflow-visible">
            <div className="rounded-[28px] bg-white border border-[#E5D5C0] p-5 sm:p-6 shadow-sm overflow-visible">
              <div className="flex items-center justify-between">
                <h2 className="font-extrabold text-[15px] tracking-wide">MÉTODO</h2>
                <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#E5D5C0] text-[#4A2C1D]">
                  ESCOLHA 1
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 lg:grid-cols-5 gap-2.5 lg:gap-2">
                {METHODS.map((item) => {
                  const active = method === item.id;
                  const Icon = METHOD_ICONS[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => setMethod(item.id)}
                      className={`group relative flex flex-col items-start justify-start text-left rounded-[18px] border p-3 lg:px-2.5 lg:py-3 transition-all min-h-[72px] lg:min-h-[80px] min-w-0 ${
                        active
                          ? 'bg-[#4A2C1D] text-[#FFF8E7] border-[#4A2C1D] shadow-[0_8px_20px_-8px_rgba(74,44,29,0.5)]'
                          : 'bg-white hover:bg-[#FFFCF5] border-[#E5D5C0] hover:border-[#D87D4A]/40'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-[12px] grid place-items-center mb-2.5 transition-colors ${
                          active
                            ? 'bg-white/15 text-white'
                            : 'bg-white border border-[#E5D5C0] text-[#4A2C1D]'
                        }`}
                      >
                        <Icon size={18} strokeWidth={2.2} />
                      </div>
                      <div
                        className={`text-[14px] lg:text-[13px] font-extrabold leading-tight ${
                          active ? 'text-white' : 'text-[#4A2C1D]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div
                        className={`mt-1 text-[12px] lg:text-[11px] font-bold leading-tight ${
                          active ? 'text-white/80' : 'text-[#4A2C1D]/70'
                        }`}
                      >
                        {item.desc}
                      </div>
                      {active && (
                        <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#D87D4A]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[28px] bg-white border border-[#E5D5C0] p-5 sm:p-6 shadow-sm overflow-visible relative z-10">
              <div className="flex items-center justify-between">
                <h2 className="font-extrabold text-[15px] tracking-wide">QUANTIDADE</h2>
                <div className="flex items-center gap-2">
                  <div className="text-[13px] font-extrabold px-3 py-1 rounded-full bg-[#D87D4A] text-white min-h-[28px] grid place-items-center">
                    {result.totalWater} ml total
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  onClick={() => setCups((prev) => Math.max(MIN_CUPS, prev - 1))}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-white border border-[#E5D5C0] grid place-items-center font-extrabold text-[22px] text-[#4A2C1D] hover:bg-[#FFFCF5] active:scale-[0.98] transition"
                >
                  −
                </button>
                <div className="flex-1">
                  <div className="flex justify-between items-end mb-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[36px] font-extrabold leading-none tracking-tight">
                        {cups}
                      </span>
                      <span className="text-[16px] font-bold text-[#4A2C1D]">
                        {cups === 1 ? 'xícara' : 'xícaras'}
                      </span>
                    </div>
                    <div className="text-[12px] font-bold text-[#4A2C1D]/50 flex gap-1">
                      {Array.from({ length: MAX_CUPS }).map((_, index) => (
                        <div
                          key={index}
                          className={`w-1.5 h-3 rounded-full ${
                            index < cups ? 'bg-[#D87D4A]' : 'bg-[#E5D5C0]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={MIN_CUPS}
                    max={MAX_CUPS}
                    value={cups}
                    onChange={(event) => setCups(parseInt(event.target.value, 10))}
                    className="w-full accent-[#D87D4A] h-2 rounded-full appearance-none bg-[#E5D5C0] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#4A2C1D] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow"
                  />
                  <div className="mt-2 flex justify-between text-[12px] font-bold text-[#4A2C1D]/70">
                    <span>{MIN_CUPS}</span>
                    <span>{MAX_CUPS} xícaras</span>
                  </div>
                </div>
                <button
                  onClick={() => setCups((prev) => Math.min(MAX_CUPS, prev + 1))}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-full bg-[#4A2C1D] text-white grid place-items-center font-extrabold text-[22px] shadow hover:bg-[#5a3726] active:scale-[0.98] transition"
                >
                  +
                </button>
              </div>

              <div
                className="mt-5 relative overflow-visible rounded-[14px] bg-white border border-[#E5D5C0] p-3 flex flex-row flex-wrap gap-4 items-center justify-start shadow-sm"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderWidth: '1px',
                  borderColor: '#E5D5C0',
                  padding: '12px',
                  zIndex: 20,
                  overflow: 'visible',
                }}
              >
                <span
                  className="inline-flex items-center gap-2 font-bold leading-none"
                  style={{ color: '#4A2C1D', fontSize: '14px', fontWeight: 800 }}
                >
                  <span style={{ fontSize: '16px' }} aria-hidden>
                    ☕
                  </span>{' '}
                  1 xícara = 100ml
                </span>
                <span
                  className="inline-flex items-center gap-2 font-bold leading-none"
                  style={{ color: '#4A2C1D', fontSize: '14px', fontWeight: 800 }}
                >
                  <span style={{ fontSize: '16px' }} aria-hidden>
                    {'\uD83E\uDD44'}
                  </span>{' '}
                  1 colher = ~7g
                </span>
              </div>

              {method === 'prensa' && (
                <div className="mt-4 text-[13px] leading-[1.4] font-bold bg-white border border-dashed border-[#E5D5C0] rounded-[14px] p-3 flex gap-2 text-[#4A2C1D]">
                  <Info size={16} className="shrink-0 mt-[1px] text-[#D87D4A]" />
                  <span>
                    Prensa: base 350ml para 2 pessoas. Ajustamos para {result.waterPerCup}ml por
                    xícara automaticamente.
                  </span>
                </div>
              )}

              {method === 'espresso' && (
                <div className="mt-4 text-[13px] leading-[1.4] font-bold bg-white border border-dashed border-[#E5D5C0] rounded-[14px] p-3 flex gap-2 text-[#4A2C1D]">
                  <Info size={16} className="shrink-0 mt-[1px] text-[#D87D4A]" />
                  <span>
                    Espresso: 1 dose = 50ml. {cups} {cups === 1 ? 'dose' : 'doses'} ={' '}
                    {result.totalWater}ml no total.
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-[28px] bg-white border border-[#E5D5C0] p-5 shadow-sm overflow-visible flex flex-col">
                <h2 className="font-extrabold text-[15px] tracking-wide">INTENSIDADE</h2>
                <div className="mt-4 flex-1 grid grid-cols-3 gap-1.5">
                  {INTENSITIES.map((item) => {
                    const active = intensity === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setIntensity(item.id)}
                        className={`h-full rounded-[16px] border px-1 py-3 min-w-0 flex flex-col items-center justify-center text-center transition min-h-[48px] ${
                          active
                            ? 'bg-[#4A2C1D] border-[#4A2C1D] text-white shadow'
                            : 'bg-white border-[#E5D5C0] hover:bg-[#FFFCF5] text-[#4A2C1D]'
                        }`}
                      >
                        <div className="text-[13px] font-extrabold leading-tight">{item.label}</div>
                        <div
                          className={`text-[11px] font-bold leading-tight mt-0.5 ${
                            active ? 'text-white/80' : 'text-[#4A2C1D]/70'
                          }`}
                        >
                          {item.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[28px] bg-white border border-[#E5D5C0] p-5 shadow-sm overflow-visible flex flex-col">
                <h2 className="font-extrabold text-[15px] tracking-wide">GRÃO</h2>
                <div className="mt-4 flex-1 grid grid-cols-3 gap-1.5">
                  {GRAINS.map((item) => {
                    const active = grain === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setGrain(item.id)}
                        className={`h-full rounded-[16px] border px-1 py-3 min-w-0 flex flex-col items-center justify-center text-center transition min-h-[48px] ${
                          active
                            ? 'bg-[#D87D4A] border-[#D87D4A] text-white shadow'
                            : 'bg-white border-[#E5D5C0] hover:bg-[#FFFCF5] text-[#4A2C1D]'
                        }`}
                      >
                        <div className="text-[13px] font-extrabold leading-tight">{item.label}</div>
                        <div
                          className={`text-[11px] font-bold leading-tight mt-0.5 ${
                            active ? 'text-white/90' : 'text-[#4A2C1D]/70'
                          }`}
                        >
                          {item.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:sticky lg:top-6 overflow-visible">
            <div className="rounded-[28px] bg-[#4A2C1D] text-[#FFF8E7] p-5 sm:p-6 shadow-[0_16px_40px_-12px_rgba(74,44,29,0.5)] relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#D87D4A]/20 rounded-full blur-[0.5px]" />
              <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-white/5 rounded-full" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <h2 className="font-extrabold text-[13px] tracking-[0.12em] opacity-80">
                    RESULTADO
                  </h2>
                  <div className="flex items-center gap-1.5 text-[12px] font-bold px-2.5 py-1 rounded-full bg-white/10 border border-white/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D87D4A] animate-pulse" /> AO VIVO
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  <div className="rounded-[20px] bg-white text-[#4A2C1D] p-4 sm:p-5 flex items-center gap-4 border border-[#E5D5C0]">
                    <div className="w-12 h-12 rounded-[14px] bg-white border border-[#E5D5C0] grid place-items-center shrink-0">
                      <Bean size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-extrabold tracking-wide text-[#4A2C1D]/70">
                        PÓ DE CAFÉ
                      </div>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-[28px] font-extrabold leading-none tracking-tight">
                          {result.grams}g
                        </span>
                        <span className="text-[14px] font-bold text-[#4A2C1D]/70">
                          • {result.spoonsText} colher{result.spoons > 1 ? 'es' : ''} de sopa
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[20px] bg-white/10 border border-white/10 backdrop-blur p-4">
                      <div className="flex items-center gap-2 text-[12px] font-bold tracking-wide opacity-80">
                        <Droplets size={14} /> ÁGUA
                      </div>
                      <div className="mt-1 text-[22px] font-extrabold leading-none">
                        {result.totalWater} ml
                      </div>
                      <div className="mt-1 text-[12px] font-bold opacity-70">
                        {cups} x {result.waterPerCup}ml
                      </div>
                    </div>
                    <div className="rounded-[20px] bg-[#D87D4A] text-white p-4 shadow">
                      <div className="flex items-center gap-2 text-[12px] font-bold tracking-wide opacity-90">
                        <Thermometer size={14} /> TEMPERATURA
                      </div>
                      <div className="mt-1 text-[22px] font-extrabold leading-none">
                        {result.temp}
                      </div>
                      <div className="mt-1 text-[12px] font-bold opacity-80">
                        {result.temp === 'Gelada' ? 'geladeira' : 'fora da fervura'}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[20px] bg-white text-[#4A2C1D] p-4 border border-[#E5D5C0]">
                      <div className="flex items-center gap-2 text-[12px] font-bold tracking-wide text-[#4A2C1D]/70">
                        <Timer size={14} /> TEMPO
                      </div>
                      <div className="mt-1 text-[20px] font-extrabold leading-none">
                        {result.time}
                      </div>
                      <div className="mt-1 text-[12px] font-bold text-[#4A2C1D]/70">infusão</div>
                    </div>
                    <div className="rounded-[20px] bg-white text-[#4A2C1D] p-4 border border-[#E5D5C0]">
                      <div className="flex items-center gap-2 text-[12px] font-bold tracking-wide text-[#4A2C1D]/70">
                        <CupSoda size={14} /> MOAGEM
                      </div>
                      <div className="mt-1 text-[18px] font-extrabold leading-none">
                        {result.grind}
                      </div>
                      <div className="mt-1 text-[12px] font-bold text-[#4A2C1D]/70">
                        {result.grindDesc}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-[16px] bg-white/10 border border-white/10 p-3.5 flex gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#D87D4A] grid place-items-center shrink-0 text-white">
                    <Heart size={14} fill="white" />
                  </div>
                  <p className="text-[13px] leading-[1.45] font-semibold text-white/90">
                    {METHOD_TIPS[method]}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white border border-[#E5D5C0] p-5 shadow-sm overflow-visible">
              <h3 className="font-extrabold text-[16px] text-[#4A2C1D]">SALVAR MINHA RECEITA</h3>
              <p className="mt-1 text-[14px] font-semibold text-[#4A2C1D] leading-[1.4]">
                Dê um nome carinhoso, tipo “cafezinho da tarde da mãe”
              </p>
              <div className="mt-4 flex gap-2">
                <input
                  value={recipeName}
                  onChange={(event) => setRecipeName(event.target.value)}
                  placeholder="Ex: cafezinho da tarde da mãe"
                  className="flex-1 h-12 min-h-[48px] rounded-[14px] bg-white border border-[#E5D5C0] px-4 text-[16px] font-semibold placeholder:text-[#4A2C1D]/40 focus:outline-none focus:ring-2 focus:ring-[#D87D4A]/30 focus:border-[#D87D4A]/40 text-[#4A2C1D]"
                />
                <button
                  onClick={handleSaveRecipe}
                  className="h-12 min-h-[48px] px-5 rounded-[14px] bg-[#4A2C1D] text-white font-extrabold text-[16px] flex items-center gap-2 hover:bg-[#5a3726] active:scale-[0.98] transition"
                >
                  <BookmarkPlus size={16} /> Salvar
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  onClick={handleShareWhatsApp}
                  className="h-12 min-h-[48px] rounded-[14px] bg-[#D87D4A] text-white font-extrabold text-[16px] flex items-center justify-center gap-2 hover:bg-[#c66e3e] active:scale-[0.98] transition"
                >
                  <Share2 size={16} /> WhatsApp
                </button>
                <button
                  onClick={handleCopyRecipe}
                  className="h-12 min-h-[48px] rounded-[14px] bg-white border border-[#E5D5C0] font-extrabold text-[16px] text-[#4A2C1D] flex items-center justify-center gap-2 hover:bg-[#FFFCF5] active:scale-[0.98] transition"
                >
                  Copiar receita
                </button>
              </div>

              {savedRecipes.length > 0 && (
                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[13px] font-extrabold tracking-wide text-[#4A2C1D]/80">
                      MINHAS RECEITAS
                    </h4>
                    <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#E5D5C0] text-[#4A2C1D]">
                      {savedRecipes.length}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 max-h-[260px] overflow-auto pr-1">
                    {savedRecipes.map((recipe) => (
                      <div
                        key={recipe.id}
                        className="group rounded-[16px] bg-white border border-[#E5D5C0] p-3 flex items-center gap-3"
                      >
                        <div className="w-9 h-9 rounded-[11px] bg-white border border-[#E5D5C0] grid place-items-center shrink-0">
                          <Coffee size={16} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-[14px] font-extrabold leading-tight truncate text-[#4A2C1D]">
                            {recipe.name}
                          </div>
                          <div className="text-[12px] font-bold text-[#4A2C1D]/70 truncate">
                            {METHODS.find((m) => m.id === recipe.method)?.label} • {recipe.cups}x •{' '}
                            {recipe.grams}g • {recipe.water}ml • {recipe.intensity}
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setMethod(recipe.method);
                            setCups(recipe.cups);
                            setIntensity(recipe.intensity);
                            setGrain(recipe.grain);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-[13px] font-extrabold px-3 py-1.5 min-h-[32px] rounded-full bg-white border border-[#E5D5C0] hover:bg-[#4A2C1D] hover:text-white transition"
                        >
                          Usar
                        </button>
                        <button
                          onClick={() => handleDeleteRecipe(recipe.id)}
                          className="w-8 h-8 min-w-[32px] min-h-[32px] grid place-items-center rounded-full hover:bg-white border border-transparent hover:border-[#E5D5C0] transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-6 space-y-3">
          <div className="rounded-[20px] bg-white border border-dashed border-[#E5D5C0] px-4 py-3.5 text-[13px] leading-[1.45] font-bold text-[#7a2d12] flex items-start sm:items-center gap-2.5 shadow-sm">
            <span className="shrink-0" aria-hidden>
              ⚠️
            </span>
            <span>
              Dica sobre o grão Conilon: é ~30% mais forte que o Arábica — use 20% menos pó ou tempo
              menor. Já calculamos com cuidado, mas prove e ajuste!
            </span>
          </div>
          <div className="text-center">
            <p className="text-[13px] font-bold tracking-wide text-[#4A2C1D]/60">
              Feito com ☕ + pão de queijo • Baseado em medidas de baristas brasileiros
            </p>
          </div>
        </footer>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="px-5 py-3 rounded-full bg-[#4A2C1D] text-white text-[14px] font-bold shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)] flex items-center gap-2 animate-[pop_0.3s_ease]">
            <span className="w-6 h-6 rounded-full bg-[#D87D4A] grid place-items-center">✓</span>{' '}
            Receita copiada/salva!
          </div>
        </div>
      )}
    </div>
  );
}
