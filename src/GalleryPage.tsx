// import clsx from "clsx";
import { MotionConfig } from "motion/react";
// import { SectionStrip } from "./ui";
// import { Appear, Words } from "./motion";
import { Footer, Header, Setup } from "./shared";
import { useDocumentTitle } from "./i18n";
import { useSmoothScroll } from "./smooth";

export default function GalleryPage() {
  useSmoothScroll();
  useDocumentTitle({
    en: "Nugget Overlay Gallery",
    id: "Galeri Overlay Nugget",
  });
  // const t = useT();
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <section
          id="download"
          className="mx-auto max-w-[1440px] border-x"
        ></section>
        <Setup index="03" />
      </main>
      <Footer />
    </MotionConfig>
  );
}
