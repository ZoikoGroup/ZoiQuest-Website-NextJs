import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LAYERS = [
  {
    title: "Organization",
    description: "Does your organization have an approved agreement?",
    icon: "/images/api-overview/icons/scope-org.svg",
    highlighted: false,
  },
  {
    title: "Tenant",
    description: "Is this tenant permitted for the data in question?",
    icon: "/images/api-overview/icons/scope-tenant.svg",
    highlighted: false,
  },
  {
    title: "Dataset",
    description: "Is the specific dataset in scope for this tenant?",
    icon: "/images/api-overview/icons/scope-dataset.svg",
    highlighted: false,
  },
  {
    title: "Scope",
    description: "Does the token’s scope allow this exact action and object?",
    icon: "/images/api-overview/icons/scope-scope.svg",
    highlighted: true,
  },
];

/** Section 05 — Scopes & consent (A scope is only one layer of access) */
export default function ScopesConsent() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Scopes &amp; consent</span>
            </p>

            <SplitText
              as="h2"
              text="A scope is only one layer of access"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Even a correctly scoped token can be refused. Access is granted
              only when every
              <br className="hidden md:inline" /> layer agrees — a scope never
              overrides the ones around it.
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {LAYERS.map((layer, index) => (
            <Reveal key={layer.title} delay={index * 60}>
              <div
                className={`flex min-h-[89px] items-center gap-4 rounded-[14px] border px-[21px] py-[19px] ${
                  layer.highlighted
                    ? "border-[#0A6B66] bg-[#E2F7F4]"
                    : "border-[#DCE8E8] bg-white"
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-[#E2F7F4]">
                  <Image
                    src={layer.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="size-[17px]"
                  />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold leading-[25.6px] text-[#0C2E30]">
                    {layer.title}
                  </h3>
                  <p className="mt-0.5 text-[14px] leading-[22.4px] text-[#51696B]">
                    {layer.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
