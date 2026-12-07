import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import styles from "./multiplePrices.module.css";

interface Plan {
  title: string;
  price: string;
  features: string[];
}

export interface MultiplePricesProps {
  title: string;
  subtitle: string;
  plans: Plan[];
}

const MultiplePrices = (datas: MultiplePricesProps) => {
  const { t } = useTranslation();

  const { title, subtitle, plans } = datas;

  return (
    <section className={styles.pricesContainer}>
      <h2 className={styles.title}>{title}</h2>
      <p>{subtitle}</p>
      <div className={styles.priceCardsContainer}>
        {plans.map((plan) => (
          <div className={styles.priceCard} key={plan.title}>
            <h3 className={styles.cardTitle}>{plan.title}</h3>
            <p className={styles.cardPrice}>{plan.price}</p>
            <ul className={styles.featuresList}>
              {plan.features.map((feature) => (
                <li className={styles.featureItem} key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              className={styles.actionButton}
              to={{ pathname: "/contact" }}
              state={{ plan }}
            >
              {t("prices.selectPlan")}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MultiplePrices;
