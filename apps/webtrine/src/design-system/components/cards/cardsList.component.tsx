import classNames from "classnames";
import DOMPurify from "dompurify";
import React, { useMemo } from "react";

import { getCustomer } from "../../../customer.utils";
import { useLoadComponents } from "../../utils/useLoadComponents.hook";
import styles from "./cardsList.module.css";

interface CardData {
  title: string;
  description: [{ text: string }];
  imageSrc?: string; // Image optionnelle
  icon?: string; // Icone optionnelle
}

interface CardsProps {
  title: string;
  description: string;
  content: CardData[];
  features?: {
    displayInline?: boolean; // Active l'affichage côte à côte
  };
}

const Cards: React.FC<CardsProps> = (props) => {
  const { title, description, content, features } = props;
  const { displayInline = false } = features || {};
  const customer = getCustomer();

  // Calculer la logique d'affichage
  const isEvenCount = content.length % 2 === 0;

  // Si une seule carte, forcer l'affichage stack même en mode inline
  const shouldUseStack = !displayInline || content.length === 1;

  // Mémoriser la liste des noms d'icônes pour éviter les re-renders
  const iconNames = useMemo(
    () => content.filter((card) => card.icon).map((card) => card.icon!),
    [content],
  );

  // Mémoriser les options pour éviter les re-renders
  const loadOptions = useMemo(() => ({ returnAsRecord: true }), []);

  const iconComponents = useLoadComponents(iconNames, loadOptions) as Record<
    string,
    React.ComponentType<{ size?: number }> | null
  >;

  return (
    <section className={styles.section}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}
      {description ? <p className={styles.description}>{description}</p> : null}
      <div
        className={classNames(styles.cardContainer, {
          [styles.displayInline]: !shouldUseStack,
        })}
        style={
          {
            // Colonnes max: pair 2 (tablette) / 4 (desktop large), impair 3
            "--cols-md": Math.min(content.length, isEvenCount ? 2 : 3),
            "--cols-xl": Math.min(content.length, isEvenCount ? 4 : 3),
          } as React.CSSProperties
        }
      >
        {content.map((card) => {
          const IconComponent = card.icon ? iconComponents[card.icon] : null;
          return (
            <div className={styles.card} key={card.title}>
              {card.imageSrc && (
                <img
                  className={styles.cardImage}
                  src={`${import.meta.env.BASE_URL}assets/${customer}/${card.imageSrc}.webp`}
                  alt={card.title}
                />
              )}
              {IconComponent && <IconComponent size={64} />}
              <p className={styles.cardTitle}>{card.title}</p>
              {card.description.map((desc) => (
                <p
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(desc.text),
                  }}
                  key={desc.text}
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Cards;
