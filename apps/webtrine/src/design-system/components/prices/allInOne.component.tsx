import classNames from "classnames";
import _ from "lodash";
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useLoadComponents } from "../../utils/useLoadComponents.hook";
import styles from "./allInOne.module.css";

interface Content {
  imgSrc: string;
  text: string;
}

export interface AllInOneProps {
  title: string;
  descriptionTop: string;
  descriptionBottom: [{ text: string }];
  price: string;
  per: string;
  buttonText: string;
  additionalDescription?: string;
  content: Content[];
}

const AllInOne = (datas: AllInOneProps) => {
  const { t } = useTranslation();

  const {
    title,
    descriptionTop,
    descriptionBottom,
    price,
    per,
    additionalDescription,
    content,
  } = datas;

  const contentItems = useMemo(
    () =>
      Object.entries(content).map(([index, data]) => ({
        name: data.imgSrc,
        text: data.text,
        index,
      })),
    [content],
  );

  const components = useLoadComponents(contentItems, {
    renderFn: (Component, data) => (
      <div className={styles.featureItem} key={data.index}>
        <Component size={32} aria-hidden="true" />
        <p
          className={styles.featureText}
          id={`feature-text-${data.index}`}
          aria-describedby={`feature-text-${data.index}`}
        >
          {data.text}
        </p>
      </div>
    ),
  }) as React.ReactNode[];

  return (
    <section className={styles.pricesContainer}>
      {title ? (
        <h2 className={styles.title} id="all-in-one-title">
          {title}
        </h2>
      ) : null}
      {descriptionTop ? (
        <p
          className={classNames(styles.description, styles.topDesc)}
          aria-labelledby="all-in-one-title"
        >
          {descriptionTop}
        </p>
      ) : null}
      <div className={styles.featuresCard} aria-labelledby="all-in-one-title">
        <div className={styles.featuresGrid}>{components}</div>
      </div>
      {descriptionBottom && !_.isEmpty(descriptionBottom)
        ? descriptionBottom.map((content) => (
            <p
              className={styles.description}
              key={content.text}
              aria-labelledby="all-in-one-title"
            >
              {content.text}
            </p>
          ))
        : null}
      <div className={styles.priceContainer}>
        <p className={styles.price}>{price}</p>
        {per ? <p className={styles.per}> / {per}</p> : null}
      </div>
      <Link
        className={styles.actionButton}
        to={{ pathname: "/contact" }}
        state={{ plan: { ...datas, title: "All In One" } }}
        aria-label={t("prices.selectPlan")} // Adding an aria-label for the button to improve accessibility
        role="button"
        // Make sure the button is focusable by keyboard navigation
      >
        {t("prices.selectPlan")}
      </Link>
      {additionalDescription ? (
        <p className={styles.description} aria-labelledby="all-in-one-title">
          {additionalDescription}
        </p>
      ) : null}
    </section>
  );
};

export default AllInOne;
