export default function ReadyToCompareCTA() {
  return (
    <section className="w-full bg-white px-4 py-6 font-sans sm:px-6">
      <div
        className="relative mx-auto w-full max-w-[16600px] overflow-hidden rounded-[40px] bg-[#0b4f55] bg-cover bg-center sm:rounded-[56px] lg:rounded-[64px]"
        style={{ backgroundImage: "url('/images/market/15.png')" }}
      >
        {/* Teal tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e6a6e]/85 via-[#0b5a60]/85 to-[#083f47]/90" />

        <div className="relative z-10 mx-auto flex min-h-[380px] max-w-[760px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[420px] sm:py-16">
          <a
            href="#"
            className="text-[11px] font-medium tracking-wide text-white/80 transition hover:text-white"
          >
            <span className="mr-1 text-[#2dd4bf]">/</span>
            Evaluate ZoiQuest
          </a>

          <h2 className="mt-4 max-w-[600px] text-[30px] font-bold leading-[1.18] tracking-tight text-white sm:text-[38px] lg:text-[42px]">
            Ready to compare only what you should?
          </h2>

          <p className="mt-5 max-w-[470px] text-[13.5px] leading-[1.65] text-white/85 sm:text-[14px]">
            See how comparability, confidence and traceable method come together
            — a demo is an evaluation conversation, not a market-score black
            box.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#14c8b4] px-6 text-[13px] font-semibold text-[#06383d] shadow-[0_8px_24px_rgba(20,200,180,0.35)] transition hover:brightness-110"
            >
              Explore the platform
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex h-[42px] items-center rounded-full border border-white/35 bg-white/10 px-6 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Review methodology
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
