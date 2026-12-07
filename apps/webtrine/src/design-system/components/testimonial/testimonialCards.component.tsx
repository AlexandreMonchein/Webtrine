import classNames from "classnames";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSelector } from "react-redux";

import { getCustomerProdConfig } from "../../../customer.utils";
import { getClient } from "../../../store/state.selector";
import CallToAction from "../../buttons/src/callToAction.component";
import baseStyles from "./testimonial.module.css";
import { Testimonial } from "./testimonial.types";
import styles from "./testimonialCards.module.css";
import type {
  TestimonialCardsItemProps,
  TestimonialCardsProps,
} from "./testimonialCards.types";

// Hook pour détecter la taille d'écran et déterminer le nombre de cartes par slide
const useResponsiveCardsPerSlide = () => {
  const [cardsPerSlide, setCardsPerSlide] = useState(1);

  useEffect(() => {
    const updateCardsPerSlide = () => {
      const width = window.innerWidth;
      // Utiliser les mêmes breakpoints que votre système
      if (width >= 1024) {
        // large
        setCardsPerSlide(3);
      } else if (width >= 768) {
        // medium
        setCardsPerSlide(2);
      } else {
        // small
        setCardsPerSlide(1);
      }
    };

    updateCardsPerSlide();
    window.addEventListener("resize", updateCardsPerSlide);

    return () => {
      window.removeEventListener("resize", updateCardsPerSlide);
    };
  }, []);

  return cardsPerSlide;
};

const TestimonialCardsItem: React.FC<TestimonialCardsItemProps> = ({
  testimonial,
}) => {
  const { name, rating, content, avatar, date } = testimonial;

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
        className={classNames(baseStyles.star, {
          [baseStyles.starFilled]: index < rating,
        })}
        aria-hidden="true"
      >
        ★
      </span>
    ));
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";

    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <article className={baseStyles.testimonialCard}>
      <div className={styles.cardHeader}>
        <div className={baseStyles.avatarContainer}>
          {avatar ? (
            <>
              <img
                src={avatar}
                alt={`profil de ${name}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const fallback = target.parentNode?.querySelector(
                    "[data-fallback]",
                  ) as HTMLElement;
                  if (fallback) {
                    fallback.style.display = "flex";
                  }
                }}
              />
              <div
                className={baseStyles.avatarFallback}
                data-fallback
                style={{ display: "none" }}
              >
                {initials}
              </div>
            </>
          ) : (
            <div className={baseStyles.avatarFallback}>{initials}</div>
          )}
        </div>

        <div className={styles.userInfo}>
          <div className={styles.userName}>{name}</div>
          {date && (
            <div className={styles.publicationDate}>{formatDate(date)}</div>
          )}
        </div>
      </div>

      <div className={styles.starsContainer}>{renderStars()}</div>

      <blockquote className={baseStyles.testimonialContent}>
        {content}
      </blockquote>
    </article>
  );
};

const TestimonialCards: React.FC<TestimonialCardsProps> = (props) => {
  const { title, dataId, features, reviewButton } = props;
  const { autoplay = false, autoplayDelay = 5000 } = features || {};
  const { name: customerName } = useSelector(getClient);
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const responsiveCardsPerSlide = useResponsiveCardsPerSlide();

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  // Créer les slides avec le nombre responsive de cartes par slide (mémorisé)
  const slides = useMemo(() => {
    const result = [];
    for (let i = 0; i < testimonials.length; i += responsiveCardsPerSlide) {
      result.push(testimonials.slice(i, i + responsiveCardsPerSlide));
    }
    return result;
  }, [testimonials, responsiveCardsPerSlide]);

  const totalSlides = slides.length;

  // Reset currentIndex si nécessaire quand cardsPerSlide change
  useEffect(() => {
    if (currentIndex >= totalSlides) {
      setCurrentIndex(0);
    }
  }, [responsiveCardsPerSlide, currentIndex, totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, totalSlides - 1)));
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Gestion du swipe tactile pour mobile/tablette uniquement
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, [nextSlide, prevSlide]);

  // Gestion de l'autoplay
  useEffect(() => {
    if (autoplay && totalSlides > 1) {
      intervalRef.current = setInterval(nextSlide, autoplayDelay);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    }
    return undefined;
  }, [autoplay, autoplayDelay, nextSlide, totalSlides]);

  // Pause autoplay au hover
  const handleMouseEnter = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (autoplay && totalSlides > 1) {
      intervalRef.current = setInterval(nextSlide, autoplayDelay);
    }
  }, [autoplay, totalSlides, nextSlide, autoplayDelay]);

  // Fonction pour charger les reviews depuis l'API
  const fetchGoogleReviews = useCallback(
    async (dataId: string) => {
      try {
        const config = getCustomerProdConfig(customerName);

        if (!config) {
          throw new Error("Configuration client non trouvée");
        }

        const { domainURL } = config;

        // Create AbortController for timeout (2s client-side timeout)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000);

        const response = await fetch(
          `${domainURL}/api/reviews?dataId=${dataId}&customer=${customerName}`,
          { signal: controller.signal },
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des reviews");
        }

        const data = await response.json();

        // Transformer les reviews SerpAPI en format Testimonial
        if (data.reviews && Array.isArray(data.reviews)) {
          const transformedTestimonials: Testimonial[] = data.reviews.map(
            (review: any, index: number) => ({
              id: review.review_id || `review-${index}`,
              name: review.user?.name || "Utilisateur anonyme",
              position: review.user?.reviews
                ? `${review.user.reviews} avis`
                : undefined,
              rating: review.rating || 5,
              content: review.snippet || "",
              avatar: review.user?.thumbnail || undefined,
              date: review.iso_date || review.date || undefined,
            }),
          );

          setTestimonials(transformedTestimonials);
        }

        return data;
      } catch (error) {
        // Silent fail for timeout/abort - component will just not display
        if (error instanceof Error && error.name === "AbortError") {
          console.warn("Reviews fetch timeout - component hidden");
          return [];
        }
        console.error("Erreur au chargement des reviews:", error);
        return [];
      }
    },
    [customerName],
  );

  useEffect(() => {
    if (dataId) {
      fetchGoogleReviews(dataId);
    }
  }, [fetchGoogleReviews, dataId]);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      className={baseStyles.section}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {title ? <h2 className={styles.title}>{title}</h2> : null}
      <div
        className={styles.testimonialCardsContainer}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.testimonialCardsWrapper}
          style={{ "--current-index": currentIndex } as React.CSSProperties}
        >
          {slides.map((slide, slideIndex) => (
            <div
              className={styles.testimonialCardsSlide}
              key={`slide-${slideIndex}`}
            >
              {slide.map((testimonial) => (
                <TestimonialCardsItem
                  key={testimonial.id}
                  testimonial={testimonial}
                />
              ))}
            </div>
          ))}
        </div>

        {totalSlides > 1 && (
          <div className={baseStyles.navigationContainer}>
            <div className={baseStyles.paginationContainer}>
              {slides.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  className={classNames(baseStyles.paginationDot, {
                    [baseStyles.paginationDotActive]: index === currentIndex,
                  })}
                  onClick={() => goToSlide(index)}
                  aria-label={`Aller au slide ${index + 1}`}
                  type="button"
                />
              ))}
            </div>
          </div>
        )}
      </div>
      {reviewButton && (
        <div className={styles.ctaContainer}>
          <CallToAction
            text={reviewButton.text}
            href={reviewButton.url}
            variant={reviewButton.variant || "primary"}
            size={reviewButton.size || "medium"}
            shape={reviewButton.shape || "rounded"}
          />
        </div>
      )}
    </section>
  );
};

export default TestimonialCards;
