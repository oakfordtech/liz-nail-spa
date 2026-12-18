"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { PublicSiteContent } from "@/lib/public-site/types";
import styles from "../site.module.css";

export function NailoraGalleryCarousel({
  images,
}: {
  images: PublicSiteContent["gallery"]["images"];
}) {
  const t = useTranslations("PublicSiteGallery");
  const columns = Math.min(3, images.length);
  const loop = images.length > columns;
  const [carouselRef, api] = useEmblaCarousel({
    active: images.length > 1,
    align: "start",
    loop,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [state, setState] = useState({
    canPrev: false,
    canNext: false,
    current: 1,
    positions: 1,
    visible: null as number[] | null,
  });

  useEffect(() => {
    if (!api) return;
    const update = () => {
      const visible = api.slidesInView();
      setState({
        canPrev: api.canScrollPrev(),
        canNext: api.canScrollNext(),
        current: api.selectedScrollSnap() + 1,
        positions: api.scrollSnapList().length,
        visible: visible.length ? visible : null,
      });
    };
    update();
    api.on("select", update).on("reInit", update).on("slidesInView", update);
    return () => {
      api
        .off("select", update)
        .off("reInit", update)
        .off("slidesInView", update);
    };
  }, [api]);

  const scrollable = state.canPrev || state.canNext;
  const controls = [
    {
      label: "previous",
      Icon: ArrowLeft,
      enabled: state.canPrev,
      scroll: () => api?.scrollPrev(),
    },
    {
      label: "next",
      Icon: ArrowRight,
      enabled: state.canNext,
      scroll: () => api?.scrollNext(),
    },
  ] as const;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    if (event.key === "ArrowLeft" && state.canPrev) {
      event.preventDefault();
      api?.scrollPrev();
    } else if (event.key === "ArrowRight" && state.canNext) {
      event.preventDefault();
      api?.scrollNext();
    }
  };

  return (
    <div
      role="group"
      aria-roledescription={t("carousel")}
      aria-labelledby="gallery-title"
      className={styles.galleryCarousel}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={carouselRef}
        id="gallery-viewport"
        className={styles.galleryViewport}
        data-ready={Boolean(api)}
        tabIndex={images.length > 1 ? 0 : undefined}
        aria-label={t("instructions")}
      >
        <div
          className={styles.galleryTrack}
          data-loop={loop}
          style={{ "--gallery-columns": columns } as CSSProperties}
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              role="group"
              aria-roledescription={t("slide")}
              aria-label={t("item", {
                current: index + 1,
                total: images.length,
              })}
              aria-hidden={
                state.visible === null
                  ? undefined
                  : !state.visible.includes(index)
              }
              className={styles.gallerySlide}
            >
              <div
                className={styles.galleryImage}
                data-entrance-part="image"
                style={
                  {
                    "--entry-delay": `${300 + (index % columns) * 200}ms`,
                  } as CSSProperties
                }
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={`(max-width: 960px) ${Math.ceil(100 / columns)}vw, ${Math.ceil(912 / columns)}px`}
                  preload={index === (images.length > 1 ? 1 : 0)}
                  draggable={false}
                  className={styles.photo}
                  style={{ objectPosition: image.objectPosition ?? "center" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 ? (
        <div
          className={styles.galleryControls}
          data-entrance-part="action"
          style={{ "--entry-delay": "900ms" } as CSSProperties}
          data-scrollable={scrollable}
          aria-hidden={!scrollable}
        >
          <p className="sr-only" role="status" aria-atomic="true">
            {t("position", { current: state.current, total: state.positions })}
          </p>
          <div className={styles.galleryButtons}>
            {controls.map(({ label, Icon, enabled, scroll }) => (
              <button
                key={label}
                type="button"

                className={styles.galleryControl}
                aria-label={t(label)}
                aria-controls="gallery-viewport"
                aria-disabled={!enabled}
                onClick={() => {
                  if (enabled) scroll();
                }}
              >
                <Icon aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
