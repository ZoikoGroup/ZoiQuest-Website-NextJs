import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const STAGES = [
  {
    num: "01",
    icon: `${ICON}lifecycle-intake.svg`,
    title: "Intake",
    text: "Source rights, lawful-basis review and supplier checks. Anything that fails is rejected or quarantined.",
    exit: "accepted, quarantined or rejected",
  },
  {
    num: "02",
    icon: `${ICON}lifecycle-purpose.svg`,
    title: "Purpose",
    text: "Data minimization, counsel review of the lawful basis and disclosure of the fields used.",
    exit: "fields limited to a stated purpose",
  },
  {
    num: "03",
    icon: `${ICON}lifecycle-processing.svg`,
    title: "Processing",
    text: "Transformation and attribution, with a privacy review before anything is shown.",
    exit: "reviewed output or suppression",
  },
  {
    num: "04",
    icon: `${ICON}lifecycle-storage.svg`,
    title: "Storage",
    text: "Protection, tenancy, location and schedule, each qualified by scope.",
    exit: "held under a stated schedule",
  },
  {
    num: "05",
    icon: `${ICON}lifecycle-sharing.svg`,
    title: "Sharing",
    text: "Categories of recipient, separate ZoikoVertex permission and legal review.",
    exit: "authorized transfer or denial",
  },
  {
    num: "06",
    icon: `${ICON}lifecycle-disposition.svg`,
    title: "Disposition",
    text: "A retention trigger, then deletion or return, with copies, legal holds and proof accounted for.",
    exit: "deleted, returned or preserved",
  },
] as const;

export default function HandlingLifecycle() {
  return (
    <section
      id="lifecycle"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Handling lifecycle
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Six stages, from intake to exit"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#B7CCCD]">
              Each stage has a control, an accountable owner and a defined exit.
              This is a specimen lifecycle, not a description of running
              infrastructure.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.num} delay={0.05 * i}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-[16px] border border-[#1E4448] bg-[#133236] p-[25px]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex size-11 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                      <Image
                        src={stage.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                      />
                    </div>
                    <span className="text-[14px] font-bold text-[#7FA3A5]">
                      {stage.num}
                    </span>
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    {stage.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#B7CCCD]">
                    {stage.text}
                  </p>
                </div>

                <div className="border-t border-[#1E4448] pt-3.5 text-[13px] font-bold">
                  <span className="text-[#00C8B8]">Exit:</span>{" "}
                  <span className="font-normal text-[#7FA3A5]">
                    {stage.exit}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
