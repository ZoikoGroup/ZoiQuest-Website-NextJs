import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

const ISSUE_GROUPS = [
  {
    title: "Account & access",
    image: "issue-account.webp",
    icon: "issue-account.svg",
    isHighlighted: false,
    items: [
      "General product question",
      "Sign-in & account access",
      "Members & permissions",
      "Accessibility assistance",
    ],
  },
  {
    title: "Billing & plans",
    image: "issue-billing.webp",
    icon: "issue-billing.svg",
    isHighlighted: false,
    items: [
      "Subscription & plan",
      "Payment or billing",
      "Invoice or receipt",
      "Business & partnerships",
    ],
  },
  {
    title: "Product & data",
    image: "issue-product.webp",
    icon: "issue-product.svg",
    isHighlighted: false,
    items: [
      "Search or result issue",
      "Research data correction",
      "Bug or broken feature",
      "Connector or API request",
    ],
  },
  {
    title: "Trust & safety",
    image: "issue-trust.webp",
    icon: "issue-trust.svg",
    isHighlighted: true,
    items: [
      "Privacy or data rights",
      "Security incident",
      "Suspicious message or misuse",
      "Developer technical request",
    ],
  },
] as const;

export default function IssueCategories() {
  return (
    <section id="issues" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Step 1 · Your issue
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="What do you need help with?"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#51696B]">
              Sixteen planned issue types in four groups. Each one opens its
              verified route once the team that owns it signs off.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ISSUE_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={0.05 * i}>
              <article
                className={`flex h-full flex-col overflow-hidden rounded-[20px] border bg-white ${
                  group.isHighlighted ? "border-[#F2C9B5]" : "border-[#E3ECEC]"
                }`}
              >
                <div className="relative h-[165px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${group.image}`}
                    alt={group.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-[22px]">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${group.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-3.5 divide-y divide-[#E3ECEC]">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 text-[14px] leading-[1.45] text-[#0C2E30]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
