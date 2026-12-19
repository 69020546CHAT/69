import { useEffect, useMemo, useState } from 'react';
import { Check, Lock, Minus, Plus, ShieldAlert, Sparkles } from 'lucide-react';
import { usePawBite } from '../context/PawBiteContext';
import { DOG_IMAGES, FOOD_FORMULAS } from '../data/initialData';
import { FormulaId } from '../types';
import { getAllergyConflictIngredients } from '../utils/format';
import { SafeImage } from './SafeImage';

export function CalculatorScreen() {
  const { dogs, selectedDogId, setSelectedDogId, savePortionPlan, setActivePage } = usePawBite();

  // Default to Cocoa + Chicken on initial visit if Cocoa exists, showcasing allergy blocker like the design
  const defaultDog = useMemo(() => {
    const cocoa = dogs.find((d) => d.id === 'cocoa');
    if (selectedDogId && dogs.some((d) => d.id === selectedDogId)) {
      return dogs.find((d) => d.id === selectedDogId)!;
    }
    return cocoa ?? dogs[0];
  }, [dogs, selectedDogId]);

  const [dogId, setDogId] = useState<string>(defaultDog.id);
  const [formulaId, setFormulaId] = useState<FormulaId>(
    defaultDog.id === 'cocoa' ? 'chicken' : defaultDog.formulaId
  );
  const [grams, setGrams] = useState<number>(defaultDog.dailyGrams);

  const dog = dogs.find((d) => d.id === dogId) ?? dogs[0];
  const formula = FOOD_FORMULAS.find((f) => f.id === formulaId) ?? FOOD_FORMULAS[0];

  useEffect(() => {
    setGrams(dog.dailyGrams);
  }, [dog.id, dog.dailyGrams]);

  const sliderMin = Math.max(40, Math.min(80, dog.minSafeGrams - 20));
  const sliderMax = Math.max(220, dog.maxSafeGrams + 40);

  const conflictIngredients = getAllergyConflictIngredients(
    dog.allergies,
    formula.containsIngredients
  );
  const hasAllergyConflict = conflictIngredients.length > 0;

  const estimatedKcal = Math.round(grams * formula.kcalPerGram);
  const morningGrams = Math.floor(grams / 2);
  const eveningGrams = grams - morningGrams;

  const stepGrams = (delta: number) => {
    setGrams((prev) => Math.min(sliderMax, Math.max(sliderMin, prev + delta)));
  };

  const handleDogChange = (nextDogId: string) => {
    setDogId(nextDogId);
    setSelectedDogId(nextDogId);
    const nextDog = dogs.find((d) => d.id === nextDogId);
    if (nextDog) {
      setGrams(nextDog.dailyGrams);
      setFormulaId(nextDog.formulaId);
    }
  };

  const handleSave = () => {
    const ok = savePortionPlan(dog.id, formula.id, grams);
    if (ok) {
      setActivePage('dashboard');
    }
  };

  return (
    <div className="flex flex-col gap-[25.888px]">
      <section>
        <p className="text-[12.224px] font-medium text-on-surface-variant mb-1.5">
          คำนวณตามน้ำหนักและกิจกรรม · ป้องกันการตวงเกินขนาด
        </p>
        <h1 className="text-[25.888px] md:text-[41.888px] leading-[1.24] font-bold tracking-[-0.5px] text-on-surface text-balance">
          คำนวณปริมาณและโภชนาการ
        </h1>
      </section>

      {/* Golden Ratio 5:3 Split */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.618034fr_1fr] gap-[25.888px] items-start">
        {/* Left Stage: Portion Form & Safety Guardrails */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-[12.224px] p-[25.888px] flex flex-col gap-[25.888px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-dog"
                className="block text-[13.666px] font-semibold text-on-surface mb-2"
              >
                เลือกสุนัขที่ต้องการจัดมื้อ
              </label>
              <select
                id="calc-dog"
                value={dog.id}
                onChange={(e) => handleDogChange(e.target.value)}
                className="w-full rounded-[9.889px] border border-outline-variant bg-surface-container-low px-3.5 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {dogs.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.shortBreed} · {item.weightKg} กก. ·{' '}
                    {item.allergies.length > 0 ? `แพ้${item.allergies[0]}` : item.statusLabel})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-formula"
                className="block text-[13.666px] font-semibold text-on-surface mb-2"
              >
                เลือกสูตรอาหารจากคลัง
              </label>
              <select
                id="calc-formula"
                value={formula.id}
                onChange={(e) => setFormulaId(e.target.value as FormulaId)}
                className="w-full rounded-[9.889px] border border-outline-variant bg-surface-container-low px-3.5 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {FOOD_FORMULAS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.description})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Allergy Blocker Alert */}
          {hasAllergyConflict && (
            <div
              role="alert"
              className="flex items-start gap-3.5 bg-error-container text-on-error-container border border-error rounded-[12.224px] p-4"
            >
              <ShieldAlert
                className="w-5 h-5 shrink-0 mt-0.5"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <div>
                <p className="text-[16px] font-semibold">
                  ระบบป้องกันการแพ้อาหารทำงาน: พบส่วนผสมของ{conflictIngredients.join(', ')}
                </p>
                <p className="text-[13.666px] leading-[22.112px] mt-0.5">
                  {dog.name}มีประวัติแพ้{dog.allergies.join(', ')}{' '}
                  ระบบจึงล็อคปุ่มบันทึกแผนอาหารจนกว่าจะเปลี่ยนเป็นสูตรที่ปลอดภัย
                </p>
              </div>
            </div>
          )}

          {/* Portion Gram Stepper (Unit locked to grams) */}
          <div className="bg-surface-container-low border border-outline-variant rounded-[12.224px] p-4 md:p-5 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-[19.776px] leading-[27.33px] font-semibold text-on-surface">
                  ปรับปริมาณอาหารต่อวัน (กรัม)
                </h2>
                <p className="text-[13.666px] text-on-surface-variant mt-0.5">
                  ล็อคหน่วยเป็น "กรัม" เพื่อป้องกันความสับสนระหว่างช้อนตวงแต่ละยี่ห้อ
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepGrams(-10)}
                  aria-label="ลดปริมาณ 10 กรัม"
                  className="inline-flex items-center justify-center w-[41.888px] h-[41.888px] rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Minus className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </button>
                <span className="font-mono text-[25.888px] leading-[35.776px] font-semibold text-on-surface px-2 min-w-[92px] text-center tabular-nums">
                  {grams} ก.
                </span>
                <button
                  type="button"
                  onClick={() => stepGrams(10)}
                  aria-label="เพิ่มปริมาณ 10 กรัม"
                  className="inline-flex items-center justify-center w-[41.888px] h-[41.888px] rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Plus className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>

            <input
              id="gram-slider"
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={5}
              value={grams}
              onChange={(e) => setGrams(Number(e.target.value))}
              aria-label="ปรับปริมาณอาหารต่อวันเป็นกรัม"
              className="paw-range w-full"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 text-[12.224px] font-medium text-on-surface-variant tabular-nums">
              <span>ขั้นต่ำปลอดภัย: {dog.minSafeGrams} ก.</span>
              <button
                type="button"
                onClick={() => setGrams(dog.recommendedGrams)}
                className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container px-3.5 py-1.5 rounded-full font-semibold border border-outline-variant hover:bg-surface-variant transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>
                  ใช้ค่าแนะนำ: {dog.recommendedGrams} ก. (
                  {Math.round(dog.recommendedGrams * formula.kcalPerGram)} kcal)
                </span>
              </button>
              <span>สูงสุด: {dog.maxSafeGrams} ก.</span>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
            <span
              className={`text-[13.666px] ${
                hasAllergyConflict ? 'text-on-surface font-medium' : 'text-on-surface-variant'
              }`}
            >
              {hasAllergyConflict
                ? `กรุณาเปลี่ยนสูตรอาหารเป็นสูตรปลอด${conflictIngredients.join(' / ')}ก่อนบันทึก`
                : 'สูตรอาหารปลอดภัย ไม่มีส่วนผสมที่สุนัขแพ้'}
            </span>

            <button
              type="button"
              disabled={hasAllergyConflict}
              onClick={handleSave}
              className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-[13.666px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                hasAllergyConflict
                  ? 'bg-surface-container-highest text-on-surface-variant cursor-not-allowed border border-outline-variant'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              {hasAllergyConflict ? (
                <Lock className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Check className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              )}
              <span>บันทึกแผนอาหาร</span>
            </button>
          </div>
        </section>

        {/* Right Rail: Visual Bowl Card & Macro Split */}
        <aside className="flex flex-col gap-[25.888px]">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-[12.224px] overflow-hidden">
            <div className="relative h-56 bg-surface-container-low">
              <SafeImage
                src={DOG_IMAGES.bowl}
                alt="ชามอาหารสุนัขสัดส่วนสมดุล"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-white text-[13.666px] font-semibold">
                แบ่ง 2 มื้อ/วัน
              </span>
            </div>

            <div className="p-[25.888px] flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-[22.112px] leading-[30.558px] font-semibold text-on-surface">
                  พลังงานสุทธิต่อวัน
                </h2>
                <span className="font-mono text-[25.888px] leading-[35.776px] font-semibold text-primary tabular-nums whitespace-nowrap">
                  {estimatedKcal} kcal
                </span>
              </div>

              <p className="text-[13.666px] leading-[22.112px] text-on-surface-variant tabular-nums">
                แบ่งเป็น 2 มื้อ (เช้า {morningGrams} กรัม · เย็น {eveningGrams} กรัม) เพื่อการย่อยที่สมดุล
              </p>

              <div className="pt-4 border-t border-outline-variant">
                <span className="text-[12.224px] font-medium text-on-surface-variant block mb-3">
                  สัดส่วนสารอาหารหลัก ({formula.shortName})
                </span>
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="bg-surface-container-low rounded-[9.889px] p-3">
                    <span className="text-[12.224px] font-medium text-on-surface-variant block">
                      โปรตีน
                    </span>
                    <span className="font-mono text-[15px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                      {formula.proteinPct}%
                    </span>
                  </div>
                  <div className="bg-surface-container-low rounded-[9.889px] p-3">
                    <span className="text-[12.224px] font-medium text-on-surface-variant block">
                      ไขมันดี
                    </span>
                    <span className="font-mono text-[15px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                      {formula.fatPct}%
                    </span>
                  </div>
                  <div className="bg-surface-container-low rounded-[9.889px] p-3">
                    <span className="text-[12.224px] font-medium text-on-surface-variant block">
                      ไฟเบอร์
                    </span>
                    <span className="font-mono text-[15px] font-semibold text-on-surface tabular-nums mt-0.5 block">
                      {formula.fiberPct}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </aside>
      </div>
    </div>
  );
}
