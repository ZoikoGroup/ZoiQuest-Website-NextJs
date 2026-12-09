import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/market-demand/icons/";

const CLASSES = [
  {
    icon: `${ICON}class-observed-icon.svg`,
    chart: `${ICON}class-observed-chart.svg`,
    title: "Observed",
    text: "Eligible recorded activity from a named, rights-cleared source.",
    disclose: "Source, unit and collection window",
  },
  {
    icon: `${ICON}class-estimated-icon.svg`,
    chart: `${ICON}class-estimated-chart.svg`,
    title: "Estimated",
    text: "Derived through a model. Not a direct count of all behaviour.",
    disclose: "Model version, assumptions, uncertainty",
  },
  {
    icon: `${ICON}class-forecast-icon.svg`,
    chart: `${ICON}class-forecast-chart.svg`,
    title: "Forecast",
    text: "A conditional scenario, not a promise of future activity.",
    disclose: "Horizon, assumptions, validation",
  },
];

/** Section 3 — Three classes of signal (Observed, estimated or forecast. Never mixed.) */
export default function SignalClasses() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-[15px] text-center">
            <p className="text-sm font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Three classes of signal
            </p>
            <SplitText
              as="h2"
              text="Observed, estimated or forecast. Never mixed."
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Each class has its own line, its own label and its own duty to
              disclose.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {CLASSES.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="flex h-full flex-col rounded-[28px] border border-white/12 bg-[#133236] p-8">
                <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#00C8B8]/16">
                  <Image
                    src={item.icon}
                    alt=""
                    width={48}
                    height={24}
                    unoptimized
                    className="h-6 w-12 object-contain"
                  />
                </div>

                <h3 className="mt-3.5 text-2xl font-bold leading-[31.2px] tracking-[-0.01em] text-white">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-6 text-white/80">
                  {item.text}
                </p>

                <div className="mt-4">
                  <Image
                    src={item.chart}
                    alt=""
                    width={334}
                    height={24}
                    unoptimized
                    className="h-6 w-full object-contain object-left"
                  />
                </div>

                <div className="mt-3.5 flex flex-col gap-1 border-t border-dashed border-white/25 pt-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#00C8B8]">
                    Must disclose
                  </span>
                  <span className="text-sm text-white/85">{item.disclose}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
