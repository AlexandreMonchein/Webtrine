import classNames from "classnames";
import React, { useCallback, useEffect, useRef, useState } from "react";

import styles from "./testimonial.module.css";
import type {
  TestimonialCardProps,
  TestimonialComponentProps,
} from "./testimonial.types";

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const { name, position, company, rating, content, avatar, date } =
    testimonial;

  const displayPosition =
    position && company ? `${position} chez ${company}` : position || company;

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={classNames(styles.star, {
          [styles.starFilled]: index < rating,
        })}
        aria-hidden="true"
      >
        ★
      </span>
    ));
  };

  return (
    <article className={styles.testimonialCard}>
      <header className={styles.testimonialHeader}>
        <div className={styles.avatarContainer}>
          {avatar ? (
            <img
              src={avatar}
              alt={`Profil de ${name}`}
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                if (target.parentNode) {
                  const fallback = document.createElement("div");
                  fallback.className = "avatar-fallback";
                  fallback.textContent = initials;
                  fallback.style.cssText = `
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--color-primary, #007bff);
                    color: var(--color-on-primary, #ffffff);
                    font-weight: 600;
                    font-size: 1.25rem;
                  `;
                  target.parentNode.appendChild(fallback);
                }
              }}
            />
          ) : (
            <div
              className={styles.avatarFallback}
              aria-label={`Initiales de ${name}`}
            >
              {initials}
            </div>
          )}
        </div>

        <div className={styles.testimonialInfo}>
          <h3 className={styles.testimonialName}>{name}</h3>
          {displayPosition && (
            <p className={styles.testimonialPosition}>{displayPosition}</p>
          )}
          <div
            className={styles.starRating}
            role="img"
            aria-label={`${rating} étoiles sur 5`}
          >
            {renderStars()}
          </div>
        </div>
      </header>

      <blockquote className={styles.testimonialContent} cite={name}>
        {content}
      </blockquote>

      {date && (
        <footer className={styles.testimonialFooter}>
          <time
            dateTime={date}
            aria-label={`Témoignage publié le ${new Date(date).toLocaleDateString("fr-FR")}`}
          >
            {new Date(date).toLocaleDateString("fr-FR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </footer>
      )}
    </article>
  );
};

const TestimonialComponent: React.FC<TestimonialComponentProps> = ({
  testimonials,
  autoplay = false,
  autoplayDelay = 5000,
  showPagination = true,
  className,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalItems = testimonials.length;
  const canNavigate = totalItems > 1;

  // Navigation functions
  const goToNext = useCallback(() => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  }, [canNavigate, totalItems]);

  const goToPrevious = useCallback(() => {
    if (!canNavigate) return;
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  }, [canNavigate, totalItems]);

  const goToSlide = useCallback(
    (index: number) => {
      if (!canNavigate || index < 0 || index >= totalItems) return;
      setCurrentIndex(index);
    },
    [canNavigate, totalItems],
  );

  // Autoplay logic
  useEffect(() => {
    if (autoplay && canNavigate && !isPaused) {
      autoplayRef.current = setInterval(goToNext, autoplayDelay);
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [autoplay, canNavigate, isPaused, autoplayDelay, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!canNavigate) return;

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          goToPrevious();
          break;
        case "ArrowRight":
          event.preventDefault();
          goToNext();
          break;
        case "Home":
          event.preventDefault();
          goToSlide(0);
          break;
        case "End":
          event.preventDefault();
          goToSlide(totalItems - 1);
          break;
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      if (container) {
        container.removeEventListener("keydown", handleKeyDown);
      }
    };
  }, [canNavigate, goToPrevious, goToNext, goToSlide, totalItems]);

  // Pause autoplay on hover/focus
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);
  const handleFocus = () => setIsPaused(true);
  const handleBlur = () => setIsPaused(false);

  if (!testimonials.length) {
    return (
      <div className={classNames(styles.testimonialContainer, className)}>
        <p>Aucun témoignage disponible.</p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- hover/focus only pause autoplay
    <div
      ref={containerRef}
      className={classNames(styles.testimonialContainer, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      role="region"
      aria-label="Carrousel de témoignages"
    >
      {/* Screen reader announcements */}
      <div
        className={styles.accessibleContent}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        Témoignage {currentIndex + 1} sur {totalItems}
      </div>

      <div
        className={styles.testimonialWrapper}
        style={{ "--current-index": currentIndex } as React.CSSProperties}
        role="group"
        aria-label="Témoignages clients"
      >
        {testimonials.map((testimonial, index) => (
          <div
            className={styles.testimonialSlide}
            key={testimonial.id}
            aria-hidden={index !== currentIndex}
            role="tabpanel"
            aria-labelledby={`testimonial-tab-${index}`}
          >
            <TestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      {showPagination && (
        <div
          className={styles.paginationContainer}
          role="tablist"
          aria-label="Sélection de témoignage"
        >
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              className={classNames(styles.paginationDot, {
                [styles.paginationDotActive]: index === currentIndex,
              })}
              onClick={() => goToSlide(index)}
              aria-label={`Aller au témoignage ${index + 1}`}
              role="tab"
              id={`testimonial-tab-${index}`}
              aria-selected={index === currentIndex}
              type="button"
            />
          ))}
        </div>
      )}

      {/* Autoplay indicator */}
      {autoplay && canNavigate && (
        <div className={styles.accessibleContent}>
          Carrousel en lecture automatique.
          {isPaused
            ? "En pause."
            : `Changement automatique toutes les ${autoplayDelay / 1000} secondes.`}
          Utilisez les flèches du clavier ou survolez pour contrôler.
        </div>
      )}
    </div>
  );
};

export default TestimonialComponent;
export { TestimonialCard };
