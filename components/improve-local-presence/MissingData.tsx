import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STATES = [
  {
    label: "Unknown",
    text: "Nothing is known about this place or surface.",
    borderColor: "#9AA9AB",
  },
  {
    label: "Withheld",
    text: "Exists, but can’t be shown for privacy or rights.",
    borderColor: "#A2501F",
  },
  {
    label: "Delayed",
    text: "Not yet available from the source.",
    borderColor: "#8F6209",
  },
  {
    label: "Not sampled",
    text: "The observation wasn’t collected.",
    borderColor: "#10535A",
  },
  {
    label: "Observed zero",
    text: "Sampled, eligible, and truly absent.",
    borderColor: "#0F7A70",
  },
];

/** Section — MISSING DATA (“No data” is never the same as zero) */
export default function MissingData() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Missing data
              </p>
              <SplitText
                as="h2"
                lines={["“No data” is never the", "same as zero"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                No eligible source observation is available for this
                <br className="hidden md:inline" /> comparison. This is not a
                measured zero.
              </p>

              <div
                className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[240px]"
                style={{
                  backgroundImage:
                    "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
                }}
              >
                <Image
                  src="/images/improve-local-presence/missing-data-store.png"
                  alt="Interior of a small neighbourhood store"
                  fill
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-3">
            {STATES.map((item, i) => (
              <Reveal key={item.label} delay={i * 65}>
                <div
                  className="flex min-h-[61px] flex-col gap-1 rounded-[14px] border border-[#DCE8E8] border-l-[6px] bg-white px-[22px] py-4 sm:flex-row sm:items-center sm:gap-4"
                  style={{ borderLeftColor: item.borderColor }}
                >
                  <span className="w-[140px] shrink-0 text-[17px] font-bold leading-[21.67px] text-[#07282C]">
                    {item.label}
                  </span>
                  <span className="text-[15px] leading-[22.5px] text-[#4A5F62]">
                    {item.text}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
