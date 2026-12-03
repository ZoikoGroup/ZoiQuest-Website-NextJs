import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/seo-content-teams/";
const ICON = "/images/seo-content-teams/icons/";

/** Section 10 — Who it's for (The people doing the work) */
export default function Audience() {
  return (
    <ImageCardGrid
      bg="white"
      eyebrow="Who it's for"
      title="The people doing the work"
      cardHeightClass="min-h-[374px]"
      items={[
        {
          icon: `${ICON}audience-seo-leads.svg`,
          titleKey: "SEO leads",
          title: "SEO leads",
          text: (
            <>
              Connect intent, visibility and
              <br className="hidden sm:inline" /> technical findings.
            </>
          ),
          image: `${IMG}split-disciplines-not-guarantees.png`,
          alt: "SEO leads",
        },
        {
          icon: `${ICON}audience-strategists.svg`,
          titleKey: "Content strategists",
          title: "Content strategists",
          text: (
            <>
              Find topics worth writing or
              <br className="hidden sm:inline" /> updating.
            </>
          ),
          image: `${IMG}audience-content-strategists.png`,
          alt: "Content strategists",
        },
        {
          icon: `${ICON}audience-technical.svg`,
          titleKey: "Technical SEOs",
          title: "Technical SEOs",
          text: (
            <>
              Separate site-health issues from
              <br className="hidden sm:inline" /> content gaps.
            </>
          ),
          image: `${IMG}audience-technical-seos.png`,
          alt: "Technical SEOs",
        },
        {
          icon: `${ICON}audience-editors.svg`,
          titleKey: "Editors",
          title: "Editors",
          text: (
            <>
              Keep editorial judgment firmly in
              <br className="hidden sm:inline" /> the loop.
            </>
          ),
          image: `${IMG}audience-editors.png`,
          alt: "Editors",
        },
      ]}
    />
  );
}
