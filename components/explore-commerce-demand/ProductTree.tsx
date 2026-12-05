import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 07 — PRODUCT TREE (A product, a variant and an offer aren’t the same thing) */
export default function ProductTree() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[617fr_535fr] lg:gap-14 xl:gap-[88px]">
          <Reveal>
            <div
              aria-label="Catalog category contains a product, its variants, and seller offers"
              className="rounded-[28px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-10 sm:pl-[62px]"
            >
              <div className="flex flex-col">
                <div className="inline-flex h-[62px] w-fit items-center gap-3 rounded-[14px] border border-[#DCE8E8] bg-[#07282C] px-5">
                  <span className="flex size-8 items-center justify-center rounded-[9px] bg-[rgba(0,200,184,0.18)]">
                    <Image
                      src="/images/explore-commerce-demand/icons/tree-category.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px]"
                    />
                  </span>
                  <span className="text-[16px] font-semibold leading-[20.4px] text-white">
                    Catalog category
                  </span>
                </div>

                <div className="ml-[7px] flex flex-col gap-3 border-l-2 border-[#B8D9D5] pl-7 pt-4">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 top-[30px] h-[2px] w-7 bg-[#B8D9D5]"
                    />
                    <div className="inline-flex h-[62px] w-fit items-center gap-3 rounded-[14px] border border-[#DCE8E8] bg-[#F4F8F8] px-5">
                      <span className="flex size-8 items-center justify-center rounded-[9px] bg-[#E0F4F1]">
                        <Image
                          src="/images/explore-commerce-demand/icons/tree-product.svg"
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="size-[18px]"
                        />
                      </span>
                      <span className="text-[16px] font-semibold leading-[20.4px] text-[#07282C]">
                        Product
                      </span>
                    </div>

                    <div className="ml-7 flex flex-col gap-3 border-l-2 border-[#B8D9D5] pl-7 pt-3">
                      <div className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-7 top-[30px] h-[2px] w-7 bg-[#B8D9D5]"
                        />
                        <div className="inline-flex h-[62px] w-fit items-center gap-3 rounded-[14px] border border-[#DCE8E8] bg-[#F4F8F8] px-5">
                          <span className="flex size-8 items-center justify-center rounded-[9px] bg-[#E0F4F1]">
                            <Image
                              src="/images/explore-commerce-demand/icons/tree-variant.svg"
                              alt=""
                              width={18}
                              height={18}
                              unoptimized
                              className="size-[18px]"
                            />
                          </span>
                          <span className="text-[16px] font-semibold leading-[20.4px] text-[#07282C]">
                            Variant · size, colour
                          </span>
                        </div>

                        <div className="ml-7 flex flex-col gap-3 border-l-2 border-[#B8D9D5] pl-7 pt-3">
                          {["Seller offer A", "Seller offer B"].map((offer) => (
                            <div key={offer} className="relative">
                              <span
                                aria-hidden="true"
                                className="absolute -left-7 top-[30px] h-[2px] w-7 bg-[#B8D9D5]"
                              />
                              <div className="inline-flex h-[62px] w-fit items-center gap-3 rounded-[14px] border border-[#DCE8E8] bg-[#E0F4F1] px-5">
                                <span className="flex size-8 items-center justify-center rounded-[9px] bg-[#E0F4F1]">
                                  <Image
                                    src="/images/explore-commerce-demand/icons/tree-offer.svg"
                                    alt=""
                                    width={18}
                                    height={18}
                                    unoptimized
                                    className="size-[18px]"
                                  />
                                </span>
                                <span className="text-[16px] font-semibold leading-[20.4px] text-[#07282C]">
                                  {offer}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Product identity
              </p>
              <SplitText
                as="h2"
                lines={[
                  "A product, a variant and",
                  "an offer aren’t the same",
                  "thing",
                ]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] min-[1400px]:w-[572px]">
                Mixing levels is the quickest way to a wrong comparison. We
                <br className="hidden min-[1400px]:inline" /> keep catalog
                taxonomy, product, variant and seller offer
                <br className="hidden min-[1400px]:inline" /> distinct.
              </p>

              <div
                className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[240px]"
                style={{
                  backgroundImage:
                    "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
                }}
              >
                <Image
                  src="/images/explore-commerce-demand/product-tree-boxes.png"
                  alt="Stack of labeled boxes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 535px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
