import {
  CheckCircle2,
  Clock,
  Lock,
  Moon,
  Package,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Undo2,
} from 'lucide-react';
import { usePawBite } from '../context/PawBiteContext';
import { SafeImage } from './SafeImage';

export function DashboardScreen() {
  const {
    dogs,
    selectedDog,
    setSelectedDogId,
    setActivePage,
    confirmMeal,
    undoMeal,
    caregiver,
    setCaregiver,
    pantry,
  } = usePawBite();

  const givenKcal =
    (selectedDog.morningMeal.fed ? selectedDog.morningMeal.kcal : 0) +
    (selectedDog.eveningMeal.fed ? selectedDog.eveningMeal.kcal : 0);
  const leftKcal = Math.max(0, selectedDog.dailyKcalGoal - givenKcal);
  const progressPct =
    selectedDog.dailyKcalGoal > 0
      ? Math.min(100, Math.round((givenKcal / selectedDog.dailyKcalGoal) * 100))
      : 0;

  const lowStockItem = pantry.find((p) => p.status === 'low');
  const expiredItem = pantry.find((p) => p.status === 'expired');

  return (
    <div className="flex flex-col gap-[25.888px]">
      {/* Page Title + Dog Switcher */}
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="text-[12.224px] font-medium text-on-surface-variant mb-1.5">
            วันพฤหัสบดีที่ 10 ธันวาคม · บ้านคุณสมชาย
          </p>
          <h1 className="text-[25.888px] md:text-[41.888px] leading-[1.24] font-bold tracking-[-0.5px] text-on-surface text-balance">
            ตารางมื้ออาหารวันนี้
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="เลือกสุนัข">
          {dogs.map((dog) => {
            const active = dog.id === selectedDog.id;
            return (
              <button
                key={dog.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDogId(dog.id)}
                className={`inline-flex items-center px-4 py-2 rounded-full text-[13.666px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {dog.name} ({dog.shortBreed})
              </button>
            );
          })}
        </div>
      </section>

      {/* Golden Ratio 5:3 Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.618034fr_1fr] gap-[25.888px] items-start">
        {/* Left Main Stage */}
        <div className="flex flex-col gap-[25.888px]">
          {/* Hero Portrait Card */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-[12.224px] overflow-hidden grid grid-cols-1 md:grid-cols-3">
            <div className="md:col-span-1 bg-surface-container-low aspect-[4/3] md:aspect-auto md:min-h-[260px]">
              <SafeImage
                src={selectedDog.image}
                alt={`${selectedDog.name} สุนัขพันธุ์${selectedDog.breed}`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-2 p-[25.888px] flex flex-col justify-between gap-[25.888px]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-[25.888px] leading-[35.776px] font-semibold text-on-surface">
                    {selectedDog.name}
                  </h2>
                  <p className="text-[16px] leading-[25.888px] text-on-surface-variant mt-0.5 tabular-nums">
                    {selectedDog.breed} · อายุ {selectedDog.ageYears} ปี · น้ำหนัก{' '}
                    {selectedDog.weightKg} กก. · {selectedDog.statusLabel}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <span className="text-[12.224px] font-medium text-on-surface-variant block">
                    เป้าหมายพลังงานวันนี้
                  </span>
                  <span className="font-mono text-[25.888px] leading-[35.776px] font-semibold text-primary tabular-nums">
                    {selectedDog.dailyKcalGoal} kcal
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[12.224px] font-medium text-on-surface-variant block">
                    สูตรอาหารหลักที่ใช้งาน
                  </span>
                  <span className="text-[16px] font-semibold text-on-surface tabular-nums">
                    {selectedDog.formulaNote} ({selectedDog.dailyGrams} กรัม/วัน)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('calculator')}
                  className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full text-[13.666px] font-semibold border border-outline-variant hover:bg-surface-variant transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <SlidersHorizontal className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>ปรับสัดส่วน</span>
                </button>
              </div>
            </div>
          </article>

          {/* Today's Meal Checklist */}
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[22.112px] leading-[30.558px] font-semibold text-on-surface">
                รายการมื้ออาหารประจำวัน
              </h2>

              <div className="flex items-center gap-2 text-[12.224px] text-on-surface-variant">
                <span>ผู้บันทึก:</span>
                <div className="inline-flex items-center p-0.5 bg-surface-container rounded-full border border-outline-variant">
                  {(['สมชาย', 'นุ่น'] as const).map((person) => (
                    <button
                      key={person}
                      type="button"
                      onClick={() => setCaregiver(person)}
                      className={`px-3 py-1 rounded-full font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        caregiver === person
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {person}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Morning Meal Card */}
            <article
              className={`bg-surface-container-lowest rounded-[12.224px] p-[25.888px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border ${
                selectedDog.morningMeal.fed ? 'border-outline-variant' : 'border-primary'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-[41.888px] h-[41.888px] rounded-full flex items-center justify-center shrink-0 ${
                    selectedDog.morningMeal.fed
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  <Sun className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[19.776px] leading-[27.33px] font-semibold text-on-surface">
                    มื้อเช้า · {selectedDog.morningMeal.time}
                  </h3>
                  <p className="text-[12.224px] font-medium text-on-surface-variant mt-0.5">
                    {selectedDog.morningMeal.fed ? (
                      <span className="inline-flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                        ให้แล้วโดย {selectedDog.morningMeal.fedBy ?? 'สมชาย'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                        รอให้อาหาร
                      </span>
                    )}
                  </p>
                  <p className="text-[16px] leading-[25.888px] text-on-surface-variant mt-1.5 tabular-nums">
                    {selectedDog.morningMeal.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {selectedDog.morningMeal.fed ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface-variant px-5 py-2.5 rounded-full text-[13.666px] font-semibold cursor-not-allowed border border-outline-variant whitespace-nowrap"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>บันทึกแล้ว</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => confirmMeal(selectedDog.id, 'morning')}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-full text-[13.666px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>ยืนยันให้มื้อเช้า</span>
                  </button>
                )}
              </div>
            </article>

            {/* Evening Meal Card */}
            <article
              className={`bg-surface-container-lowest rounded-[12.224px] p-[25.888px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border ${
                selectedDog.eveningMeal.fed ? 'border-outline-variant' : 'border-primary'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-[41.888px] h-[41.888px] rounded-full flex items-center justify-center shrink-0 ${
                    selectedDog.eveningMeal.fed
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  <Moon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[19.776px] leading-[27.33px] font-semibold text-on-surface">
                    มื้อเย็น · {selectedDog.eveningMeal.time}
                  </h3>
                  <p className="text-[12.224px] font-medium text-on-surface-variant mt-0.5">
                    {selectedDog.eveningMeal.fed ? (
                      <span className="inline-flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                        ให้แล้วโดย {selectedDog.eveningMeal.fedBy ?? caregiver} · ล็อคกันให้ซ้ำ
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.8} aria-hidden="true" />
                        รอให้อาหาร
                      </span>
                    )}
                  </p>
                  <p className="text-[16px] leading-[25.888px] text-on-surface-variant mt-1.5 tabular-nums">
                    {selectedDog.eveningMeal.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {selectedDog.eveningMeal.fed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => undoMeal(selectedDog.id, 'evening')}
                      className="inline-flex items-center justify-center gap-1.5 bg-surface-container-low text-on-surface px-4 py-2.5 rounded-full text-[13.666px] font-semibold border border-outline-variant hover:bg-surface-variant transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Undo2 className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>เลิกทำ</span>
                    </button>
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface-variant px-5 py-2.5 rounded-full text-[13.666px] font-semibold cursor-not-allowed border border-outline-variant whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>บันทึกแล้ว</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => confirmMeal(selectedDog.id, 'evening')}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-full text-[13.666px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>ยืนยันให้มื้อเย็น</span>
                  </button>
                )}
              </div>
            </article>
          </section>
        </div>

        {/* Right Secondary Rail */}
        <aside className="flex flex-col gap-[25.888px]">
          {/* Daily Calorie Progress */}
          <article className="bg-surface-container-lowest border border-outline-variant rounded-[12.224px] p-[25.888px] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[22.112px] leading-[30.558px] font-semibold text-on-surface">
                พลังงานสะสมวันนี้
              </h2>
              <span className="font-mono text-[13.666px] font-medium text-primary tabular-nums whitespace-nowrap">
                {givenKcal} / {selectedDog.dailyKcalGoal} kcal
              </span>
            </div>

            <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-[width] duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
                role="progressbar"
                aria-valuenow={givenKcal}
                aria-valuemin={0}
                aria-valuemax={selectedDog.dailyKcalGoal}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-outline-variant">
              <div>
                <span className="text-[12.224px] font-medium text-on-surface-variant block">
                  ให้ไปแล้ว
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[25.888px] leading-[35.776px] font-semibold text-on-surface tabular-nums">
                    {givenKcal}
                  </span>
                  <span className="text-[13.666px] text-on-surface-variant">kcal</span>
                </div>
              </div>
              <div>
                <span className="text-[12.224px] font-medium text-on-surface-variant block">
                  คงเหลือวันนี้
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[25.888px] leading-[35.776px] font-semibold text-tertiary tabular-nums">
                    {leftKcal}
                  </span>
                  <span className="text-[13.666px] text-on-surface-variant">kcal</span>
                </div>
              </div>
            </div>
          </article>

          {/* Guardrail Summary */}
          <section className="flex flex-col gap-4">
            <h2 className="text-[22.112px] leading-[30.558px] font-semibold text-on-surface">
              ระบบป้องกันความผิดพลาด
            </h2>

            <div
              role="status"
              className="flex items-start gap-3.5 bg-secondary-container text-on-secondary-container border border-primary rounded-[12.224px] p-4"
            >
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <p className="text-[16px] font-semibold">
                  {selectedDog.morningMeal.fed
                    ? 'ล็อคปุ่มมื้อเช้าแล้ว'
                    : 'พร้อมบันทึกมื้อเช้า'}
                </p>
                <p className="text-[13.666px] leading-[22.112px] mt-0.5">
                  {selectedDog.morningMeal.fed
                    ? 'ป้องกันคนในบ้านตักอาหารให้ซ้ำซ้อนโดยไม่ได้ตั้งใจ'
                    : 'เมื่อกดยืนยันแล้ว ปุ่มจะถูกล็อคอัตโนมัติเพื่อกันการให้ซ้ำ'}
                </p>
              </div>
            </div>

            {lowStockItem ? (
              <button
                type="button"
                onClick={() => setActivePage('pantry')}
                className="text-left flex items-start gap-3.5 bg-tertiary-container text-on-tertiary-container border border-tertiary rounded-[12.224px] p-4 hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Package className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <p className="text-[16px] font-semibold">
                    {lowStockItem.name} เหลือ {lowStockItem.daysLeft} วัน
                  </p>
                  <p className="text-[13.666px] leading-[22.112px] mt-0.5">
                    {expiredItem
                      ? `และมี ${expiredItem.name} หมดอายุแล้ว กดเพื่อตรวจสอบคลังอาหาร`
                      : 'ควรเตรียมสั่งซื้อเพิ่มล่วงหน้า กดเพื่อเปิดคลังอาหาร'}
                  </p>
                </div>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActivePage('pantry')}
                className="text-left flex items-start gap-3.5 bg-surface-container-low text-on-surface border border-outline-variant rounded-[12.224px] p-4 hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Package className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <p className="text-[16px] font-semibold">คลังอาหารพร้อมใช้งาน</p>
                  <p className="text-[13.666px] leading-[22.112px] mt-0.5 text-on-surface-variant">
                    ไม่มีรายการใกล้หมดในสัปดาห์นี้
                  </p>
                </div>
              </button>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
