import classNames from "classnames";
import { useEffect, useState } from "react";

import { getCustomer } from "../../../customer.utils";
import { ToggleButton } from "../../buttons/src/classicButton.component";
import styles from "./banner.module.css";
import { BannerDatas } from "./banner.types";

const Banner = (datas: BannerDatas) => {
  const customer = getCustomer();

  const {
    features: {
      multi,
      medium = false,
      mask = true,
      logoAsTitle = false,
      splitContact = false,
    },
    title,
    subTitle,
    subTitle2,
    images,
    textPosition = "bottom-left",
    contact,
  } = datas;

  const [currentIndex, setCurrentIndex] = useState(0);

  // Helper function to generate srcSet for portrait images (mobile + tablet)
  const generatePortraitSrcSet = (imageName: string) => {
    const baseUrl = `/assets/${customer}`;
    return `${baseUrl}/${imageName}_540x816.webp 540w, ${baseUrl}/${imageName}_1024x1366.webp 1024w`;
  };

  // Helper function to generate srcSet for landscape images (desktop)
  const generateLandscapeSrcSet = (imageName: string) => {
    const baseUrl = `/assets/${customer}`;
    return `${baseUrl}/${imageName}_1920x1080.webp 1920w, ${baseUrl}/${imageName}_2560x1440.webp 2560w`;
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;

    if (multi) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 5000);

      return () => clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [images.length, multi]);

  // Convert kebab-case to camelCase for CSS class names
  const textPositionClass = textPosition.replace(/-([a-z])/g, (g) =>
    g[1].toUpperCase(),
  );

  // Render title content (either logo or text)
  const renderTitleContent = () => {
    if (logoAsTitle && title) {
      return (
        <div className={styles.logoContainer}>
          <img
            src={`/assets/${customer}/icons/${title}.webp`}
            alt={title}
            className={styles.logo}
          />
        </div>
      );
    }

    return (
      <>
        {title ? <h1 className={styles.title}>{title}</h1> : null}
        {subTitle ? <h2 className={styles.subTitle}>{subTitle}</h2> : null}
        {subTitle2 ? <h2 className={styles.subTitle}>{subTitle2}</h2> : null}
      </>
    );
  };

  const isSplit = splitContact && Boolean(contact?.length);

  const contactButtons = contact ? (
    <div className={styles.contactContainer}>
      {contact.map((info, index) => (
        <ToggleButton key={`${info.type}-${index}`} {...info} />
      ))}
    </div>
  ) : null;

  return (
    <section
      className={classNames(styles.content, styles[textPositionClass], {
        [styles.medium]: medium,
        [styles.split]: isSplit,
      })}
      data-testid="bannerRoot"
    >
      <div className={styles.textContainer}>
        {renderTitleContent()}
        {isSplit ? null : contactButtons}
      </div>
      {isSplit ? contactButtons : null}
      <div
        className={classNames(styles.backgroundContainer, {
          [styles.mask]: mask,
        })}
      >
        {images.map((image, index) => {
          const { name, copyright } = image || {};
          const { url, title: copyrightTitle } = copyright || {};

          return (
            <div key={name}>
              <picture>
                {/* Portrait images for mobile and tablet */}
                <source
                  media="(orientation: portrait)"
                  srcSet={generatePortraitSrcSet(name)}
                  sizes="100vw"
                />
                {/* Landscape images for desktop */}
                <source
                  media="(orientation: landscape)"
                  srcSet={generateLandscapeSrcSet(name)}
                  sizes="100vw"
                />
                {/* Fallback image */}
                <img
                  alt={`Background ${name}`}
                  src={`/assets/${customer}/${name}_540x1170.webp`}
                  className={classNames(styles.background, {
                    [styles.active]: index === currentIndex,
                  })}
                />
              </picture>
              {url && copyrightTitle ? (
                <a
                  key={`link-${url}`}
                  href={url}
                  className={styles.redirectLink}
                >
                  {copyrightTitle}
                </a>
              ) : null}
            </div>
          );
        })}
      </div>
      {multi ? (
        <div className={styles.selectorsContainer}>
          {images.map((image, index) => (
            <button
              type="button"
              key={`image-${image.name}`}
              className={classNames(styles.selector, {
                [styles.active]: index === currentIndex,
              })}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
};

export default Banner;
