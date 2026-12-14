import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

const COLLECTIONS = [
  {
    title: "Account access & recovery",
    meta: "0 articles · Planned",
    icon: "col-access.svg",
    isSecurity: false,
  },
  {
    title: "Invitations & permissions",
    meta: "0 articles · Planned",
    icon: "col-invites.svg",
    isSecurity: false,
  },
  {
    title: "Workspace settings",
    meta: "0 articles · Planned",
    icon: "col-workspace.svg",
    isSecurity: false,
  },
  {
    title: "Pages & navigation",
    meta: "0 articles · Planned",
    icon: "col-pages.svg",
    isSecurity: false,
  },
  {
    title: "Search & discovery",
    meta: "0 articles · Planned",
    icon: "col-search.svg",
    isSecurity: false,
  },
  {
    title: "Sources & data freshness",
    meta: "0 articles · Planned",
    icon: "col-sources.svg",
    isSecurity: false,
  },
  {
    title: "Methodology & caveats",
    meta: "0 articles · Planned",
    icon: "col-methodology.svg",
    isSecurity: false,
  },
  {
    title: "Billing & plans",
    meta: "0 articles · Planned",
    icon: "col-billing.svg",
    isSecurity: false,
  },
  {
    title: "Privacy & data requests",
    meta: "0 articles · Planned",
    icon: "col-privacy.svg",
    isSecurity: false,
  },
  {
    title: "Connectors & imports",
    meta: "0 articles · Planned",
    icon: "col-connectors.svg",
    isSecurity: false,
  },
  {
    title: "API & developer errors",
    meta: "0 articles · Planned",
    icon: "col-api.svg",
    isSecurity: false,
  },
  {
    title: "Notifications",
    meta: "0 articles · Planned",
    icon: "col-notifications.svg",
    isSecurity: false,
  },
  {
    title: "Browser, device & accessibility",
    meta: "0 articles · Planned",
    icon: "col-browser.svg",
    isSecurity: false,
  },
  {
    title: "Incidents & status",
    meta: "0 articles · Planned",
    icon: "col-incidents.svg",
    isSecurity: false,
  },
  {
    title: "Reports & exports",
    meta: "0 articles · Planned",
    icon: "col-reports.svg",
    isSecurity: false,
  },
  {
    title: "Security reporting",
    meta: "Goes straight to the security route",
    icon: "col-security.svg",
    isSecurity: true,
  },
] as const;

export default function BrowseTopics() {
  return (
    <section id="topics" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Browse by topic
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Sixteen planned help collections"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#51696B]">
              This is a planning list, not a live catalog. Article counts show
              zero until real answers are reviewed and published.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((item, i) => (
            <Reveal key={item.title} delay={0.02 * i}>
              <div
                className={`flex h-full items-start gap-3.5 rounded-[16px] border bg-white p-[21px] ${
                  item.isSecurity ? "border-[#F2C9B5]" : "border-[#E3ECEC]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${
                    item.isSecurity ? "bg-[#FCEDE4]" : "bg-[#E2F7F4]"
                  }`}
                >
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[17px] font-bold leading-[1.3] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-[13px] ${
                      item.isSecurity
                        ? "font-semibold text-[#8A3A12]"
                        : "text-[#51696B]"
                    }`}
                  >
                    {item.meta}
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
