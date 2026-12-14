import { Reveal } from "@/components/home";
import {
  BotIcon,
  FileTextIcon,
  GlobeIcon,
  KeyIcon,
  ListChecksIcon,
  MessageSquareIcon,
  ScrollTextIcon,
  ShieldCheckIcon,
  ShieldIcon,
  TriangleAlertIcon,
  UserCheckIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

type Row = { icon: IconComponent; label: string };

const UNTRUSTED: Row[] = [
  { icon: MessageSquareIcon, label: "User prompts" },
  { icon: GlobeIcon, label: "Retrieved web pages and search results" },
  { icon: FileTextIcon, label: "Uploaded documents" },
  { icon: BotIcon, label: "Agent-generated plans" },
];

const TRUSTED: Row[] = [
  { icon: KeyIcon, label: "Identity & access policy" },
  { icon: ScrollTextIcon, label: "Data rights & licensing" },
  { icon: ListChecksIcon, label: "Tool allowlists & side-effect checks" },
  { icon: UserCheckIcon, label: "Human approvals" },
];

/** Section 04 — Prompt-injection boundary (Text can suggest. Only policy can permit.) */
export default function InjectionBoundary() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="Prompt-injection boundary"
          lines={["Text can suggest. Only policy", "can permit."]}
          lead={
            <Lines
              lines={[
                "Prompts, retrieved pages and agent-written plans can contain",
                "hidden instructions. That's why permission is decided on the server,",
                "never by the content itself.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:mt-[64px] lg:grid-cols-[1fr_250px_1fr] lg:gap-6 xl:grid-cols-[480px_1fr_476px]">
          <Reveal className="h-full">
            <div className="h-full rounded-[20px] border-2 border-dashed border-[#EBCDA6] bg-[#FFF6EB] p-6 sm:p-7">
              <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-[#7A3A12]">
                <TriangleAlertIcon className="size-[22px] text-[#B4501C]" />
                Untrusted inputs
              </h3>
              <ul className="mt-5 flex flex-col gap-2.5">
                {UNTRUSTED.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-[10px] bg-white px-4 py-3 text-[15px] text-[#0C2E30]"
                  >
                    <Icon className="size-[18px] shrink-0 text-[#B4501C]" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col items-center px-4 text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-[#07282C] text-[#00C8B8] shadow-[0_10px_30px_rgba(7,40,44,0.25)]">
                <ShieldIcon className="size-7" />
              </span>
              <p className="mt-4 text-[16px] font-bold text-[#0C2E30]">
                Server-side gate
              </p>
              <p className="mt-2 max-w-[230px] text-[13.5px] leading-[21px] text-[#51696B] min-[1400px]:max-w-none">
                <Lines
                  lines={[
                    "Inputs never grant permission.",
                    "Every action is checked against",
                    "real authority.",
                  ]}
                />
              </p>
            </div>
          </Reveal>

          <Reveal delay={160} className="h-full">
            <div className="h-full rounded-[20px] bg-[#10535A] p-6 sm:p-7">
              <h3 className="flex items-center gap-2.5 text-[19px] font-bold text-white">
                <ShieldCheckIcon className="size-[22px] text-[#5BE3D6]" />
                Trusted authority
              </h3>
              <ul className="mt-5 flex flex-col gap-2.5">
                {TRUSTED.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-[10px] bg-white/10 px-4 py-3 text-[15px] text-white/90"
                  >
                    <Icon className="size-[18px] shrink-0 text-[#5BE3D6]" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
