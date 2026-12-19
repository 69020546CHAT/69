import { usePawBite } from '../context/PawBiteContext';

export function Footer() {
  const { dogs } = usePawBite();
  const names = dogs.map((d) => d.name).join(', ');

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-4 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-[25.888px] flex flex-col sm:flex-row items-center justify-between gap-2 text-on-surface-variant text-[13.666px]">
        <span>
          PawBite · ดูแลสุนัข {dogs.length} ตัว ({names})
        </span>
        <span>บ้านคุณสมชาย · บันทึกข้อมูลในเครื่องอัตโนมัติ</span>
      </div>
    </footer>
  );
}
