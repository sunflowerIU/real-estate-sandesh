"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageIcon, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { PropertyMedia } from "@/types/property";
import { useLanguage } from "@/components/providers/language-provider";
import { formatLocalizedNumber } from "@/lib/format";
import { PROPERTY_PLACEHOLDER_SRC, canOptimizePropertyImage, imageKitPropertyLoader, isImageKitPropertyImage } from "@/lib/property-image";

interface PropertyMediaCarouselProps {
  media: PropertyMedia[];
  title: string;
  copy: { gallery: string; swipe: string; previous: string; next: string; choose: string; show: string };
}

export function PropertyMediaCarousel({ media, title, copy }: PropertyMediaCarouselProps) {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const hasMultiple = media.length > 1;
  const activeMedia = media[activeIndex] ?? media[0];
  const activeSrc = failedImages.has(activeMedia.src) ? PROPERTY_PLACEHOLDER_SRC : activeMedia.src;
  const markFailed = (src: string) => {
    setFailedImages((current) => current.has(src) ? current : new Set(current).add(src));
  };

  const showPrevious = useCallback(() => {
    setDirection(-1);
    setActiveIndex((current) => (current - 1 + media.length) % media.length);
  }, [media.length]);

  const showNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((current) => (current + 1) % media.length);
  }, [media.length]);

  return (
    <section
      className="media-carousel"
      aria-label={`${title} · ${copy.gallery}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showPrevious();
        if (event.key === "ArrowRight") showNext();
      }}
    >
      <div className="detail-image carousel-stage">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={`${activeMedia.src}-${activeIndex}`}
            className="carousel-slide"
            custom={direction}
            initial={{ opacity: 0, x: direction * 90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -90 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            drag={hasMultiple ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45 || info.velocity.x < -450) showNext();
              if (info.offset.x > 45 || info.velocity.x > 450) showPrevious();
            }}
          >
            {activeMedia.type === "video" ? (
              <video controls preload="none" poster={activeMedia.poster} aria-label={activeMedia.alt ?? `${title} video`}>
                <source src={activeMedia.src} />
                Your browser does not support this property video.
              </video>
            ) : (
              <Image
                src={activeSrc}
                alt={activeMedia.alt ?? title}
                fill
                quality={70}
                loading="eager"
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                sizes="(max-width: 900px) 100vw, 720px"
                loader={isImageKitPropertyImage(activeSrc) ? imageKitPropertyLoader : undefined}
                unoptimized={!canOptimizePropertyImage(activeSrc)}
                onError={() => markFailed(activeMedia.src)}
                draggable={false}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <span className="media-counter">{formatLocalizedNumber(activeIndex + 1, language)} / {formatLocalizedNumber(media.length, language)}</span>
        {hasMultiple && <span className="swipe-hint">{copy.swipe}</span>}
        {hasMultiple && (
          <div className="carousel-controls">
            <Button variant="secondary" size="icon-lg" onClick={showPrevious} aria-label={copy.previous}><ChevronLeft /></Button>
            <Button variant="secondary" size="icon-lg" onClick={showNext} aria-label={copy.next}><ChevronRight /></Button>
          </div>
        )}
      </div>

      {hasMultiple && (
        <div className="media-thumbnails" aria-label={copy.choose}>
          {media.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              className={activeIndex === index ? "active" : ""}
              onClick={() => {
                setDirection(index > activeIndex ? 1 : -1);
                setActiveIndex(index);
              }}
              aria-label={`${copy.show} ${item.type} ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            >
              {item.type === "image" ? (
                <Image
                  src={failedImages.has(item.src) ? PROPERTY_PLACEHOLDER_SRC : item.src}
                  alt=""
                  fill
                  sizes="80px"
                  quality={40}
                  loading="lazy"
                  loader={!failedImages.has(item.src) && isImageKitPropertyImage(item.src) ? imageKitPropertyLoader : undefined}
                  unoptimized={!canOptimizePropertyImage(item.src)}
                  onError={() => markFailed(item.src)}
                />
              ) : item.poster ? (
                <Image
                  src={failedImages.has(item.poster) ? PROPERTY_PLACEHOLDER_SRC : item.poster}
                  alt=""
                  fill
                  sizes="80px"
                  quality={40}
                  loading="lazy"
                  loader={!failedImages.has(item.poster) && isImageKitPropertyImage(item.poster) ? imageKitPropertyLoader : undefined}
                  unoptimized={!canOptimizePropertyImage(item.poster)}
                  onError={() => markFailed(item.poster!)}
                />
              ) : (
                <span className="video-thumbnail"><Play aria-hidden="true" /></span>
              )}
              <span className="thumbnail-type" aria-hidden="true">{item.type === "image" ? <ImageIcon /> : <Play />}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
