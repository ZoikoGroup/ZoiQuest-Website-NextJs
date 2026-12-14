import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const GUARANTEES = [
  {
    text: "Every sample is scanned for secrets",
    icon: "code-secrets.svg",
  },
  {
    text: "Sandbox vs production is always labelled",
    icon: "code-env.svg",
  },
  {
    text: "Errors shown in RFC 9457 problem format",
    icon: "code-rfc.svg",
  },
] as const;

const CODE_SAMPLE = `GET [BASE_URL]/v[X]/projects
Authorization: Bearer $ZOIQUEST_TOKEN

HTTP/1.1 403 Forbidden
Content-Type: application/problem+json

{
  "type": "https://errors.zoiquest.example/insufficient-role",
  "title": "Workspace role required",
  "status": 403,
  "detail": "Editor access is required for this project.",
  "instance": "/v[X]/projects"
}`;

export default function SafeCodeExamples() {
  return (
    <section
      id="code-examples"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Code examples
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Examples you can trust not to leak anything"
              className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[540px] text-[17px] leading-[1.6] text-[#B7CCCD]">
                Every API request and error specimen uses environment variables
                and clear placeholders — never real keys, internal URLs, or live
                customer payloads.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {GUARANTEES.map((row, i) => (
                <Reveal key={row.text} delay={0.06 * i}>
                  <li className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#133236] border border-[#1E4448]">
                      <Image
                        src={`${ICON}${row.icon}`}
                        alt=""
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[16px] font-medium text-white">
                      {row.text}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-[20px] border border-[#1E4448] bg-[#0E3A3F] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#1E4448] pb-4">
                <span className="rounded-full bg-[#FCD9C4]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FCD9C4]">
                  SPECIMEN · NOT A LIVE ENDPOINT
                </span>
                <span className="rounded-full border border-[#B7E4DF]/40 px-3 py-1 text-[12px] font-semibold text-[#B7E4DF]">
                  Environment: sandbox
                </span>
              </div>

              <pre className="mt-5 overflow-x-auto font-mono text-[13px] leading-[1.65] text-[#DDF2F0]">
                <code>{CODE_SAMPLE}</code>
              </pre>

              <p className="mt-5 border-t border-[#1E4448] pt-4 text-[12px] leading-[1.5] text-[#9BBEC1]">
                Placeholders in brackets are filled in only once the real values
                are released and signed.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
