"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 06 — Make a request (Tell us what you'd like help with) */
export default function RequestForm() {
  const [actionType, setActionType] = useState("access");
  const [subject, setSubject] = useState("myself");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  return (
    <section
      id="request-form"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[440px_1fr] xl:grid-cols-[445px_585px] xl:justify-between min-[1400px]:grid-cols-[528px_648px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Make a request
              </p>

              <SplitText
                as="h2"
                lines={["Tell us what you'd like", "help with"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  We ask only for what we need to route your request. We may
                  need
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  to verify your identity before we share any information, and
                  not
                </span>
                <br className="hidden xl:inline" /> every request can be
                granted.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <div className="flex items-start gap-3.5 rounded-[14px] border border-[#F0D9B8] bg-[#FFF7EC] px-4 py-4">
                  <Image
                    src="/images/privacy-center/icons/warn-amber.svg"
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="mt-0.5 size-5 shrink-0"
                  />
                  <div>
                    <p className="text-[14.5px] font-bold leading-[20.49px] text-[#6B2E0E] min-[1400px]:text-[15px]">
                      Please don&apos;t send passwords or ID scans
                    </p>
                    <p className="mt-1 text-[13px] leading-[20px] text-[#6B4A2A] min-[1400px]:text-[14px] min-[1400px]:leading-[21.7px]">
                      If proof is needed, we&apos;ll ask through a secure
                      channel.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[14px] bg-[#F4F8F8] px-4 py-4">
                  <Image
                    src="/images/privacy-center/icons/contact-mail.svg"
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="mt-0.5 size-5 shrink-0"
                  />
                  <div>
                    <p className="text-[14.5px] font-bold leading-[20.49px] text-[#0C2E30] min-[1400px]:text-[15px]">
                      Prefer not to use a form?
                    </p>
                    <p className="mt-1 text-[13px] leading-[20px] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[21.7px]">
                      Write to [VERIFIED PRIVACY CONTACT] or [POSTAL ADDRESS].
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]"
            >
              <div className="flex items-start gap-3 rounded-[12px] bg-[#E2F7F4] px-4 py-3.5">
                <Image
                  src="/images/privacy-center/icons/form-info.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[11.5px] leading-[19px] tracking-[-0.015em] text-[#0C2E30] min-[1400px]:text-[12.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    <strong className="font-bold">
                      Preview of the planned form.
                    </strong>{" "}
                    Online submission opens once the intake service
                  </span>
                  <br className="hidden xl:inline" /> is verified. Until then,
                  please use the contact details on the left.
                </p>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="pc-action-type"
                  className="block text-[15px] font-bold leading-[20.49px] text-[#0C2E30]"
                >
                  What would you like to do?
                </label>
                <select
                  id="pc-action-type"
                  value={actionType}
                  onChange={(e) => setActionType(e.target.value)}
                  className="mt-2 h-12 w-full rounded-[12px] border border-[#C9D9D9] bg-white px-[18px] text-[15px] leading-none text-[#0C2E30] focus:border-[#00C8B8] focus:outline-none"
                >
                  <option value="access">Access my data</option>
                  <option value="correction">Correct my data</option>
                  <option value="deletion">Delete my data</option>
                  <option value="portability">Export / portability</option>
                  <option value="restriction">Restrict processing</option>
                  <option value="objection">Object to processing</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <fieldset className="mt-5">
                <legend className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                  Who is the request about?
                </legend>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  <label className="flex h-[46px] cursor-pointer items-center gap-3 rounded-[12px] border border-[#C9D9D9] px-4 text-[15px] text-[#0C2E30]">
                    <input
                      type="radio"
                      name="pc-subject"
                      value="myself"
                      checked={subject === "myself"}
                      onChange={() => setSubject("myself")}
                      className="size-3.5 accent-[#0075FF]"
                    />
                    <span>Myself</span>
                  </label>

                  <label className="flex h-[46px] cursor-pointer items-center gap-3 rounded-[12px] border border-[#C9D9D9] px-4 text-[15px] text-[#0C2E30]">
                    <input
                      type="radio"
                      name="pc-subject"
                      value="representative"
                      checked={subject === "representative"}
                      onChange={() => setSubject("representative")}
                      className="size-3.5 accent-[#0075FF]"
                    />
                    <span>Someone I represent</span>
                  </label>
                </div>
              </fieldset>

              <div className="mt-5">
                <label
                  htmlFor="pc-reply-email"
                  className="block text-[15px] font-bold leading-[20.49px] text-[#0C2E30]"
                >
                  Email for our reply
                </label>
                <input
                  id="pc-reply-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 h-[50px] w-full rounded-[12px] border border-[#C9D9D9] bg-white px-4 text-[15px] text-[#0C2E30] placeholder:text-[#757575] focus:border-[#00C8B8] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="pc-details"
                  className="block text-[15px] leading-[20.49px]"
                >
                  <span className="font-bold text-[#0C2E30]">Details </span>
                  <span className="text-[#51696B]">(optional)</span>
                </label>
                <textarea
                  id="pc-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Anything that helps us find the right records"
                  className="mt-2 w-full rounded-[12px] border border-[#C9D9D9] bg-white px-4 py-3 text-[15px] text-[#0C2E30] placeholder:text-[#757575] focus:border-[#00C8B8] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled
                aria-disabled="true"
                className="mt-5 flex h-[52px] w-full cursor-not-allowed items-center justify-center rounded-full bg-[#D9E5E5] px-6 text-[15px] font-bold leading-[21.86px] text-[#3F5557] min-[1400px]:text-[16px]"
              >
                Review request: online submission not yet open
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
