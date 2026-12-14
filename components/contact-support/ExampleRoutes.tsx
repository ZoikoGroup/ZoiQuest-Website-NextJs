import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";

const ROUTES = [
  {
    eyebrow: "ACCOUNT ACCESS",
    title: "Can't sign in",
    description:
      "Official recovery first. We'll ask for the error wording, never your code.",
    image: "route-sign-in.webp",
    isSecurity: false,
  },
  {
    eyebrow: "BILLING",
    title: "A charge looks wrong",
    description:
      "The finance team, with a masked invoice reference. No card numbers, no refund promises.",
    image: "route-billing.webp",
    isSecurity: false,
  },
  {
    eyebrow: "PRODUCT & DATA",
    title: "Something's broken",
    description:
      "Technical support, with the version and steps to reproduce. No raw logs or keys.",
    image: "route-broken.webp",
    isSecurity: false,
  },
  {
    eyebrow: "SECURITY",
    title: "A suspicious message",
    description:
      "Straight to security. Don't reply to the sender or click its links.",
    image: "route-security.webp",
    isSecurity: true,
  },
] as const;

export default function ExampleRoutes() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[714px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Common routes
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Where four common issues go"
            className={`mt-3 ${H2}`}
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROUTES.map((route, i) => (
            <Reveal key={route.title} delay={0.05 * i}>
              <article
                className={`flex h-full flex-col overflow-hidden rounded-[18px] border bg-white ${
                  route.isSecurity ? "border-[#F2C9B5]" : "border-[#E3ECEC]"
                }`}
              >
                <div className="relative h-[183px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${route.image}`}
                    alt={route.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                  <p
                    className={`text-[12px] font-bold uppercase tracking-[0.1em] ${
                      route.isSecurity ? "text-[#8A3A12]" : "text-[#0A6B66]"
                    }`}
                  >
                    {route.eyebrow}
                  </p>
                  <h3 className="text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                    {route.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[#51696B]">
                    {route.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
