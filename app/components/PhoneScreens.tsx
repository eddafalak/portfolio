import Image from "next/image";

/**
 * A full-width banner of flat phone screens side by side: phone-size screenshots of the site's pages,
 * with rounded corners and a soft shadow.
 */
export function PhoneScreens({
  screens,
  background,
  screenSize = [390, 844],
  radius = 20,
  className = "",
}: {
  screens: { image: string; label: string }[];
  background: string;
  /** Screen proportions in points (the screenshots' size at 1×); taller than a phone shows more of the page. */
  screenSize?: [number, number];
  /** Screen corner radius in px. */
  radius?: number;
  className?: string;
}) {
  return (
    <div
      // Screens share the width equally (sized by width, so they're not slim); the banner's height follows.
      className={`reveal grid gap-[3%] overflow-hidden rounded-[5px] px-[13%] py-[6%] ${className}`}
      style={{
        backgroundColor: background,
        gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))`,
      }}
    >
      {screens.map((s) => (
        <div
          key={s.image}
          className="relative w-full overflow-hidden bg-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)]"
          style={{
            aspectRatio: `${screenSize[0]} / ${screenSize[1]}`,
            borderRadius: radius,
          }}
        >
          <Image
            src={s.image}
            alt={s.label}
            fill
            sizes="(min-width: 640px) 25vw, 33vw"
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}
