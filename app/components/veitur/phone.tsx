import type { ReactNode } from "react";

/** Phone screen in design px: 390 × 808, with a 47px status bar. */
export const PHONE_SCREEN = { width: 390, height: 808, status: 47 };

export const UI_FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

export function StatusBar() {
  return (
    <div
      className="absolute inset-x-0 top-0 flex items-center justify-between bg-white px-[30px] font-semibold text-[15px] text-black"
      style={{ height: PHONE_SCREEN.status }}
    >
      <span>9:41</span>
      <span className="-translate-x-1/2 absolute top-[11px] left-1/2 h-[30px] w-[110px] rounded-full bg-black" />
      <span className="flex items-center gap-[5px]">
        <span className="h-[10px] w-[16px] rounded-[2px] bg-black" />
        <span className="h-[11px] w-[24px] rounded-[3px] border-[1.5px] border-black p-[1px]">
          <span className="block h-full w-[80%] rounded-[1px] bg-black" />
        </span>
      </span>
    </div>
  );
}

/** A phone body (414 × 832) with side buttons; the screen holds the children. */
export function VeiturPhone({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="relative h-full" style={{ aspectRatio: "414 / 832" }}>
      <span className="absolute top-[17%] left-[-0.9%] h-[3.6%] w-[1.2%] rounded-l-[2px] bg-[#2a2a2c]" />
      <span className="absolute top-[23%] left-[-0.9%] h-[7.2%] w-[1.2%] rounded-l-[2px] bg-[#2a2a2c]" />
      <span className="absolute top-[31.6%] left-[-0.9%] h-[7.2%] w-[1.2%] rounded-l-[2px] bg-[#2a2a2c]" />
      <span className="absolute top-[25%] right-[-0.9%] h-[11%] w-[1.2%] rounded-r-[2px] bg-[#2a2a2c]" />
      <div
        className="absolute inset-0 bg-[#0b0b0c] shadow-[inset_0_0_0_1.5px_#3a3a3d]"
        style={{ borderRadius: "15% / 7.5%" }}
      >
        <div
          role="img"
          aria-label={label}
          className="absolute overflow-hidden"
          style={{
            left: `${(12 / 414) * 100}%`,
            top: `${(12 / 832) * 100}%`,
            right: `${(12 / 414) * 100}%`,
            bottom: `${(12 / 832) * 100}%`,
            borderRadius: "12.3% / 5.9%",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
