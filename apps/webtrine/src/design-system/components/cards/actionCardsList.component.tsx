import React from "react";
import { Link } from "react-router-dom";

import { getCustomer } from "../../../customer.utils";
import styles from "./actionCardsList.module.css";
import { ActionCardsListProps } from "./actionCardsList.types";

const ActionCardsList: React.FC<ActionCardsListProps> = (props) => {
  const customer = getCustomer();
  const { title, cards } = props;

  return (
    <section
      className={styles.section}
      aria-labelledby="action-cards-list-title"
    >
      {title ? (
        <h2 className={styles.sectionTitle} id="action-cards-list-title">
          {title}
        </h2>
      ) : null}

      <div className={styles.cardsGrid}>
        {cards.map((card) => (
          <article className={styles.card} key={card.id}>
            <div className={styles.cardImageWrapper}>
              {card.imageSrc ? (
                <img
                  src={`${import.meta.env.BASE_URL}assets/${customer}/${card.imageSrc}.webp`}
                  alt={card.title || card.imageSrc}
                />
              ) : null}
              <div className={styles.cardContent}>
                {card.title ? <h3>{card.title}</h3> : null}
                <div className={styles.buttonsWrapper}>
                  {card.description ? <p>{card.description}</p> : null}
                  {card.buttons
                    ? card.buttons.map((btn) => (
                        <Link
                          className={styles.actionCardButton}
                          to={{ pathname: btn.route, hash: btn.hash || "" }}
                          state={{ type: btn.type }}
                          key={btn.label}
                          id={btn.id}
                          type="button"
                        >
                          {btn.label}
                        </Link>
                      ))
                    : null}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ActionCardsList;
