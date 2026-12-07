import classNames from "classnames";
import { useEffect, useRef, useState } from "react";

import { getCustomer } from "../../../customer.utils";
import { useLoadComponent } from "../../utils/useLoadComponents.hook";
import styles from "./imageList.module.css";
import type { ImageListProps } from "./imageList.types";

const List = ({
  title,
  subtitle,
  images,
  "data-testid": dataTestid,
}: ImageListProps) => {
  const customer = getCustomer();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showButtons, setShowButtons] = useState(false);

  const ChevronLeft = useLoadComponent("chevronLeft");
  const ChevronRight = useLoadComponent("chevronRight");

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      // Image width (200px) + gap (48px) = 248px per image
      const scrollAmount = direction === "left" ? -248 : 248;
      scrollContainerRef.current.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const checkOverflow = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        setShowButtons(scrollWidth > clientWidth);
      }
    };

    checkOverflow();
    window.addEventListener("resize", checkOverflow);

    return () => {
      window.removeEventListener("resize", checkOverflow);
    };
  }, []);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} data-testid={dataTestid}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}
      {subtitle ? <p className={styles.subTitle}>{subtitle}</p> : null}
      <div className={styles.container}>
        {showButtons && ChevronLeft && (
          <button
            type="button"
            className={styles.scrollButton}
            onClick={() => scroll("left")}
          >
            <ChevronLeft size={40} />
          </button>
        )}
        <div
          ref={scrollContainerRef}
          className={classNames(styles.imageList, {
            [styles.fewImages]: images.length < 5,
          })}
        >
          {images.map((image, index) => (
            <div className={styles.imageWrapper} key={`${image.src}-${index}`}>
              <img
                className={styles.imageItem}
                src={`${import.meta.env.BASE_URL}assets/${customer}/clients/${image.src}.webp`}
                alt={image.alt}
                tabIndex={-1}
              />
              <div className={styles.overlay}>
                <a tabIndex={-1} key={image.src} href={image.link}>
                  <button type="button" className={styles.consultButton}>
                    Consulter
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
        {showButtons && ChevronRight && (
          <button
            type="button"
            className={styles.scrollButton}
            onClick={() => scroll("right")}
          >
            <ChevronRight size={40} />
          </button>
        )}
      </div>
    </section>
  );
};

export default List;
